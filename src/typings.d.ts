declare module 'file-saver' {
  export function saveAs(data: Blob | string, filename?: string, disableAutoBOM?: boolean): void;
  const saveAs: (data: Blob | string, filename?: string, disableAutoBOM?: boolean) => void;
  export default saveAs;
}

