
package org.be.manager.constant;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;



@NoArgsConstructor
@Setter
@Getter
public class BaseResponse<T> {
    private boolean success;
    private String message;
    private String code;
    private int status;
    private T data;

    public static <T> BaseResponse<T> success(T data) {
        BaseResponse<T> response = new BaseResponse<>();
        response.setSuccess(true);
        response.setMessage("success");
        response.setData(data);
        return response;
    }

    public static <T> BaseResponse<T> error(String message, int status) {
        return error(message, null, status);
    }

    public static <T> BaseResponse<T> error(String message, String code, int status) {
        BaseResponse<T> response = new BaseResponse<>();
        response.setSuccess(false);
        response.setMessage(message);
        response.setCode(code);
        response.setStatus(status);
        return response;
    }

}
