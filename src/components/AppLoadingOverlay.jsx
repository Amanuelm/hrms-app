import { LoadingOverlay } from '@mantine/core';

export const AppLoadingOverlay = ({ isLoading, ...props }) => {
  return (
    <LoadingOverlay
      visible={isLoading}
      zIndex={1000}
      overlayProps={{ radius: 'sm', blur: 2 }}
      loaderProps={{ color: 'blue', type: 'bars' }}
      {...props}
    />
  );
};

export default AppLoadingOverlay;
