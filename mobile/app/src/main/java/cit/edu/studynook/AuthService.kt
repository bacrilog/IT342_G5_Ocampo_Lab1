package cit.edu.studynook

import retrofit2.Call
import retrofit2.http.Body
import retrofit2.http.POST

interface AuthService {
    @POST("/api/auth/register")
    fun register(@Body user: Map<String, String>): Call<Void>

    @POST("/api/auth/login")
    fun login(@Body user: Map<String, String>): Call<Void>
}