"use client";

import React from 'react'

const Error = ({ error, reset }: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  return (
    <div className='w-full h-screen flex justify-center items-center'>Some error occurred: {error.message}
    <button onClick={reset}>Reload page</button>
    </div>
  )
}

export default Error