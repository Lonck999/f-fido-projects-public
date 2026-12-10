export enum ApiRespCode {
    SERVICE_ERROR = 1, //service error

    SUCCESS = 0, //OK

    DENIED = 401, //Denied

    FORBIDDEN = 403, //Forbidden

    TIMEOUT = 408, //TIMEOUT

    BAD_REQ = 400, //Bad Request

    UNKNOWN = 9999, //系統錯誤，請稍後再試
}
