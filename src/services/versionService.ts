import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from './config';
import { VersionInfo } from '../types/version';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

const USE_MOCK = true;
const MOCK_DELAY_MS = 300;

export const mockVersionState = {
  currentMockVersion: 1,
  checkCount: 0,
  bumpEveryN: 3,
  mockAnnouncement: null as string | null,
};

export function resetMock() {
  mockVersionState.currentMockVersion = 1;
  mockVersionState.checkCount = 0;
  mockVersionState.mockAnnouncement = null;
}

async function fetchMockVersion(): Promise<VersionInfo> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));
  mockVersionState.checkCount++;
  if (mockVersionState.checkCount % mockVersionState.bumpEveryN === 0) {
    mockVersionState.currentMockVersion++;
    mockVersionState.mockAnnouncement =
      `内容已更新至 v${mockVersionState.currentMockVersion}，建议刷新获取最新内容`;
  }
  return {
    schemaVersion: mockVersionState.currentMockVersion,
    timestamp: Date.now(),
    announcement: mockVersionState.mockAnnouncement ?? undefined,
  };
}

export const versionService = {
  async checkVersion(): Promise<VersionInfo> {
    if (USE_MOCK) {
      return fetchMockVersion();
    }
    const { data } = await api.get<VersionInfo>(API_ENDPOINTS.VERSION_CHECK);
    return data;
  },
};
