export interface HttpClient {
  get: <TResponse>(url: string, options?: RequestInit) => Promise<TResponse>
}

const createErrorMessage = async (response: Response): Promise<string> => {
  const responseText = await response.text()

  return responseText || `Request failed with status ${response.status}`
}

export const httpClient: HttpClient = {
  get: async <TResponse>(url: string, options: RequestInit = {}): Promise<TResponse> => {
    const response = await fetch(url, {
      ...options,
      method: 'GET',
    })

    if (!response.ok)
      throw new Error(await createErrorMessage(response))

    return response.json() as Promise<TResponse>
  },
}
