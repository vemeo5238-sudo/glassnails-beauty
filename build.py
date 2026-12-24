"""Tạo các trang có địa chỉ gọn từ index.html và services/index.html.
Chạy lại sau khi sửa 2 file đó hoặc thêm nhóm dịch vụ trong data.js:  python build.py
/about/ /gallery/ /contact/  = bản sao trang chủ, script.js tự cuộn tới mục
/services/<nhom>/            = bản sao trang Services, mở sẵn nhóm đó"""
import os, re
rd = lambda f: open(f, encoding="utf-8", newline="").read()
def out(path, html, title):
    os.makedirs(path, exist_ok=True)
    html = re.sub(r"<title>.*?</title>", lambda m: f"<title>{title} \u2014 Glass Nails &amp; Spa</title>", html)
    open(path + "/index.html", "w", encoding="utf-8", newline="").write(html)
home, serv = rd("index.html"), rd("services/index.html")
for p, t in (("about", "About Us"), ("gallery", "Gallery"), ("contact", "Contact")):
    out(p, home, t)
for i, t in re.findall(r'id: "([\w-]+)", title: "([^"]+)"', rd("data.js")):
    out("services/" + i, serv, t.replace("&", "&amp;"))
    print("/services/" + i + "/")
