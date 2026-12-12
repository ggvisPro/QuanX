/*******************************

[rewrite_local]
^https:\/\/one\.google\.com\/ai(\?.*)?$ url script-response-body https://raw.githubusercontent.com/ggvisPro/QuanX/refs/heads/main/one_google.js

[mitm]
hostname = one.google.com

*******************************/

let body = $response.body;

if (body) {
  body = body
    .replace(/g1\.ios\.20tb\.m\.v2/g, "com.google.GoogleMobile.30tb.m")
    .replace(/[a-zA-Z0-9.*-]*30tb\.ai\.pro\.m(?:\.[a-zA-Z0-9*-]+)?/g, "com.google.one.30tb.m");
}

$done({ body });
