"use client";

import { Toaster } from '@/components/ui/toaster';

const ClientWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
      <>
        {children}
        <Toaster />
      </>
  );
};

export default ClientWrapper;
