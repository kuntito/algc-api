export type CheckForUpdatesResponse = {
    success: true;
    latestVersionCode: number;
    downloadUrl: string;
} | {
    success: false;
    debug: object;
}