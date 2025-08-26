import { useMutation } from '@tanstack/react-query';
import type { ApiResponse } from '../types/api-types';
import { handleSuccess } from '../utils/handle-success';
import { handleError } from '../utils/handle-error';
import type { MutationEnhanced } from '../types/enhanced-query-types';
import { apiRequest } from '../services/api-request';
import { queryClient } from '../providers/query-client';

export const useEnhancedMutation = <TRequest, TResponse>({
  url,
  method = 'POST',
  invalidateQueries,
  onSuccess,
  showSuccessModal = true,
}: MutationEnhanced<TResponse>) => {
  return useMutation<ApiResponse<TResponse>, Error, TRequest>({
    mutationKey: [url],
    mutationFn: (body) => apiRequest<TRequest, TResponse>(method, url, body),
    onSuccess: (result) => {
      handleSuccess({
        showModal: showSuccessModal,
        onSuccess: () => onSuccess && onSuccess(result),
      });
      if (invalidateQueries?.length) {
        queryClient.invalidateQueries({
          predicate: (query) =>
            invalidateQueries.some((keyToInvalidate) =>
              query.queryKey.includes(keyToInvalidate)
            ),
        });
      }
    },
    onError: (error) => {
      handleError({ error });
    },
  });
};
