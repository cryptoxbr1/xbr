import axios from 'axios';

const API_KEY = '30pSTNNXnrCAO9vHs2dW3x207rb';
const BASE_URL = 'https://api.blockvision.org/v2/monad';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': API_KEY,
  },
});

const fetchFromApi = async <T>(endpoint: string, params: any = {}): Promise<T> => {
  try {
    const response = await api.get<T>(endpoint, { params });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(`Error fetching from ${endpoint}:`, error.response?.data || error.message);
      throw new Error(error.response?.data?.message || 'An unknown error occurred');
    } else {
      console.error(`An unexpected error occurred fetching from ${endpoint}:`, error);
      throw new Error('An unexpected error occurred');
    }
  }
};

// Type definitions for API responses (can be expanded later)
interface PaginatedResponse<T> {
  data: T[];
  page: number;
  size: number;
  total: number;
}

// Account APIs
export const getAccountTokens = (address: string, page = 1, size = 10) =>
  fetchFromApi(`/account/tokens`, { address, page, size });

export const getAccountNfts = (address: string, page = 1, size = 10) =>
  fetchFromApi(`/account/nfts`, { address, page, size });

export const getAccountActivities = (address: string, page = 1, size = 10) =>
  fetchFromApi(`/account/activities`, { address, page, size });

export const getAccountTransactions = (address: string, page = 1, size = 10) =>
  fetchFromApi(`/account/transactions`, { address, page, size });

export const getInternalTransactions = (address: string, page = 1, size = 10) =>
  fetchFromApi(`/account/internal/transactions`, { address, page, size });

// Token APIs
export const getTokenActivities = (tokenAddress: string, page = 1, size = 10) =>
  fetchFromApi(`/token/activities`, { tokenAddress, page, size });

export const getTokenHolders = (tokenAddress: string, page = 1, size = 10) =>
  fetchFromApi(`/token/holders`, { tokenAddress, page, size });

export const getTokenDetail = (tokenAddress: string) =>
  fetchFromApi(`/token/detail`, { tokenAddress });

// Native Token APIs
export const getNativeHolders = (page = 1, size = 10) =>
  fetchFromApi(`/native/holders`, { page, size });

// Collection APIs
export const getCollectionActivities = (collectionAddress: string, page = 1, size = 10) =>
  fetchFromApi(`/collection/activities`, { collectionAddress, page, size });

export const getCollectionHolders = (collectionAddress: string, page = 1, size = 10) =>
  fetchFromApi(`/collection/holders`, { collectionAddress, page, size });
