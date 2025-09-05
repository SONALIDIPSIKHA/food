import { use, useEffect, useCallback } from "react";
import { useState } from "react";

async function sendHttpRequest(url, config) {
    const response = await fetch(url, config);
    const responseData = await response.json();
    if (!response.ok) {
        throw new Error('Request failed!');
    }
    return responseData;

}
export default function useHttp(defaultUrl, defaultConfig = {}) {
    const [responseData, setResponseData] = useState(null);
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false)
    const sendRequest = useCallback(async function sendRequest(postData, overrideUrl, overrideConfig) {
        setLoading(true);
        try {
            const url = overrideUrl || defaultUrl;
            const config = {
                ...defaultConfig,
                ...overrideConfig,
                body: postData ? JSON.stringify(postData) : null
            };
            const data = await sendHttpRequest(url, config);
            setResponseData(data)
            setSuccess(true)
        } catch (error) {
            setError(error);
            console.error('Error in HTTP request:', error);
            setSuccess(false)
        } finally {
            setLoading(false);
        }


    }, [defaultUrl, defaultConfig]);

    useEffect(() => {
        if (defaultConfig && defaultConfig.method && defaultConfig.method.toLowerCase() === 'get')
            sendRequest()
        return () => {
            // setResponseData(null);
            // setError(null);
            // setLoading(false);
        };
        // },[]);
    }, [sendRequest, defaultConfig]);
    const resetSuccess = useCallback(() => {
        setSuccess(false);
        setResponseData(null);
        setError(null);
    }, []);
    return { sendRequest, responseData, error, loading, success, resetSuccess };

}   