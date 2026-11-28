import { RequestHandler, Request, Response } from "express";
import { CheckForUpdatesResponse } from "./checkForUpdates.helpers";
import { envConfig } from "../../../envConfig";


const checkForUpdatesRh: RequestHandler = async (
    req: Request,
    res: Response<CheckForUpdatesResponse>
) => {
    return res
        .status(200)
        .json({
            success: true,
            latestVersionCode: Number(envConfig.LATEST_APK_VERSION_CODE),
            downloadUrl: envConfig.APK_DOWNLOAD_URL,
        })
}

export { checkForUpdatesRh };