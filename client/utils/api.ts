/**
 * A wrapper around fetch that logs requests and responses to the console 
 * to help with debugging network issues.
 */
export const loggerFetch = async (url: string, options: RequestInit = {}) => {
  const method = options.method || 'GET';
  
  console.log(`[API Request] ${method} ${url}`, {
    body: options.body ? JSON.parse(options.body as string) : null,
    headers: options.headers,
  });

  try {
    const response = await fetch(url, options);
    
    // We clone the response because .json() can only be called once
    const clonedResponse = response.clone();
    let data;
    try {
        data = await clonedResponse.json();
    } catch {
        data = "Non-JSON response";
    }

    console.log(`[API Response] ${response.status} ${url}`, data);
    
    return response;
  } catch (error) {
    console.error(`[API Error] ${method} ${url}`, error);
    throw error;
  }
};
