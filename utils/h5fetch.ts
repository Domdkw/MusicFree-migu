import axios, { AxiosRequestConfig } from 'axios';

type H5FetchInit = RequestInit & {
    maxRedirects?: number;
    cookie?: Record<string, string>;
    params?: Record<string, string>;
};

// 内部请求函数
export const _fetch = async (url: string, init?: H5FetchInit & AxiosRequestConfig) => {
    const method = (init?.method || 'GET').toUpperCase();
    const headersRaw = init?.headers;
    let headers: Record<string, string> = {};

    if (headersRaw) {
        if (headersRaw instanceof Headers) {
            headersRaw.forEach((value, key) => {
                headers[key] = value;
            });
        } else if (Array.isArray(headersRaw)) {
            headersRaw.forEach(([key, value]) => {
                headers[key] = value;
            });
        } else {
            headers = headersRaw as Record<string, string>;
        }
    }

    const axiosConfig: AxiosRequestConfig = {
        url,
        method,
        headers,
        params: init?.params,
        maxRedirects: init?.maxRedirects,
        data: init?.body,
    };

    if (init?.signal) {
        axiosConfig.signal = init.signal;
    }

    return await axios(axiosConfig);
};

// fetch API 兼容层,只返回 body
export const h5fetch = async (url: string, init?: RequestInit & AxiosRequestConfig):  Promise<any> => {
    const response = await _fetch(url, init);
    return response.data;
};
