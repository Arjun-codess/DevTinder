#devTinder APIs

##authRouter
-POST /signup
-POST /login
-POST /logout

##profileRouter
-GET /profile/view
-PATCH /profile/edit

##passwordForgotReset
-POST /password/forgot
-POST /password/reset/:token


##connectionRequestRouter
-POST /request/send/interested/:userid
-POST /request/send/ignored/:userid
-POST /request/review/accepted/:requestid
-POST /request/review/rejected/:requestid


##userRouter
-GET /user/connections
-GET /user/requests
-GET /feed -gets you the profiles of other users on platform


Status : ignore, interested, accepted, rejected