import * as React from 'react';
import { describe, it, expect, beforeEach, jest } from '@jest/globals';
import renderer from 'react-test-renderer';
import { Pressable, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';

import NewsList from '@/components/news/NewsList';

jest.mock('expo-router', () => ({ router: { push: jest.fn() } }));
jest.mock('expo-image', () => ({ Image: 'Image' }));

const push = jest.mocked(router.push);

const sample = [
  { id: 7, title: '专题文章A', summary: '摘要A', image: 'https://example.com/a.png' },
  { id: 8, title: '专题文章B', summary: '摘要B', image: 'https://example.com/b.png' },
];

describe('NewsList', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('点击文章跳转到现有详情页 /news/[id]，参数为 {id, title}', () => {
    const tree = renderer.create(<NewsList items={sample} />);
    const rows = tree.root.findAllByType(Pressable);
    expect(rows).toHaveLength(2);

    rows[0].props.onPress();

    expect(push).toHaveBeenCalledWith({
      pathname: '/news/[id]',
      params: { id: 7, title: '专题文章A' },
    });
  });

  it('loading 时显示加载指示器，不渲染列表', () => {
    const tree = renderer.create(<NewsList items={[]} loading />);
    expect(tree.root.findAllByType(ActivityIndicator).length).toBeGreaterThan(0);
    expect(tree.root.findAllByType(Pressable)).toHaveLength(0);
  });

  it('无文章时显示空态文案', () => {
    const tree = renderer.create(<NewsList items={[]} />);
    const emptyNodes = tree.root.findAll(
      (node) => node.props && node.props.children === '暂无文章'
    );
    expect(emptyNodes.length).toBeGreaterThan(0);
    expect(tree.root.findAllByType(Pressable)).toHaveLength(0);
  });
});
