// useMutation.js
import { useState, useCallback } from "react";
import { toast } from "react-toastify";
import { postAPI, putAPI, deleteAPI } from "../api/api";

export const useMutation = (apiCall) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // The mutate function triggers the API call when invoked.
  const mutate = useCallback(
    async (data, options) => {
      setLoading(true);
      setError(null);
      try {
        const response = await apiCall(data, options);
        return response.data;
      } catch (err) {
        setError(err);
        const message =
          (err.response && err.response.data && err.response.data.message) ||
          err.message ||
          err.toString();
        toast.error(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [apiCall]
  );

  return { mutate, loading, error };
};

export const usePost = (url) => {
  // Wrap the API call to pass in the specific URL along with the request data.
  const apiCall = (data, options) => postAPI(url, data, options);
  return useMutation(apiCall);
};

// Create a hook for PUT requests
export const usePut = (url) => {
  const apiCall = (data, options) => putAPI(url, data, options);
  return useMutation(apiCall);
};

// Create a hook for DELETE requests
export const useDelete = (url) => {
  // For delete requests, the data is usually embedded in the URL, so we pass no data.
  const apiCall = (_, options) => deleteAPI(url, options);
  return useMutation(apiCall);
};
