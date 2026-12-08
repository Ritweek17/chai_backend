class ApiResponse {
    constructor(statusCode, data, message = "Success") {
        this.statusCode = statusCode,
            this.message = message,
            this.data = data,
            this.stack = stack
        this.success = (statusCode < 400)
    }
}

export default ApiResponse;