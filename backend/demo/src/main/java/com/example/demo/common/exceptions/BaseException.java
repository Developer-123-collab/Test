package com.example.demo.common.exceptions;

public class BaseException extends RuntimeException {
    private int status;
    private String msg;

    public BaseException(int status, String msg) {
        super(msg);
        this.status = status;
        this.msg = msg;
    }

    public int getStatus() {
        return this.status;
    }

    public String getMsg() {
        return this.msg;
    }

}
