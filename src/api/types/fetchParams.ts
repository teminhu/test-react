export interface IFetchParams {
  url: string;
  params?: Record<string, string | number | boolean>;
  data?: Record<string, unknown> | FormData;
}
