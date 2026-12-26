# Hạ tầng triển khai Acid–Base Titration Simulator

## Kiến trúc

Ứng dụng tĩnh: chemistry engine, mô phỏng Three.js, đồ thị, đánh giá số liệu, import và Excel chạy trong trình duyệt. Không có backend/API riêng. scripts/serve.mjs chỉ phục vụ preview local; không phải backend nghiệp vụ. Không cần tạo dịch vụ Render.

Firebase Authentication/Firestore là tích hợp tùy chọn; src/firebase/labOptions.js giữ enabled: false. Lịch sử hiện dùng local storage, phụ thuộc trình duyệt và origin. Đổi sang URL Vercel không tự chuyển lịch sử đã lưu ở origin Firebase/local; không xóa dữ liệu cũ.

## Trạng thái đã xác minh trong tác vụ

| Đích | Cấu hình | Trạng thái |
| --- | --- | --- |
| Firebase Hosting | Project/site acid-base-titration-simulator; public dist | Website hiện tại HTTP 200 ở / và /simulate; bản public bccdfbb94a5380117894f8968dd11eb0f82bbd81. Chưa deploy bản sửa tên khoa trong tác vụ này. |
| Vercel | vercel.json; framework Other; build npm run build; output dist; bỏ bước install vì build chỉ dùng Node chuẩn | Đã chuẩn bị cấu hình; chưa có CLI auth/token hoặc kết nối Vercel được cấp cho phiên này. Chưa triển khai, chưa có URL được xác minh. |
| Render | Không áp dụng | Không có backend riêng; không tạo dịch vụ giả. |

Firebase URL: https://acid-base-titration-simulator.web.app/

## Vercel sau khi kết nối tài khoản/team

- Import đúng repository Quangbk47/acid-base-titration-simulator, nhánh main; xác minh tài khoản/team trước khi tạo project.
- Dùng cấu hình đã commit; chỉ dist được công bố. /simulate và /simulate/ rewrite đến index.html; không rewrite tài nguyên mất sang HTML.
- Build ưu tiên Git checkout; khi không có .git, cần system variable VERCEL_GIT_COMMIT_SHA hợp lệ (40 ký tự hex). Không ghi SHA giả hoặc token vào cấu hình. Nếu chưa có biến này, kiểm tra thiết lập expose System Environment Variables của project.
- Không cần API URL, CORS backend hoặc biến secret frontend cho chế độ guest hiện tại. Giữ online account tắt cho đến khi có tác vụ riêng xác nhận provider/rules/CSP.
- Header bảo mật tương đương Firebase hiện tại; connect-src self. JavaScript chạy trong trình duyệt là tài nguyên công khai cần thiết.
- Sau triển khai phải đối chiếu assets/release.json và hash tài nguyên; kiểm tra trực tiếp/refresh /simulate, desktop/mobile, 3D/đồ thị/Excel/import và không lỗi runtime.

## Bảo toàn Firebase

Chỉ được deploy Hosting sau khi xác minh đúng project, quyền truy cập an toàn và build đã kiểm thử. Không đổi Rules, Authentication, dữ liệu, tên miền hay traffic. Tác vụ này tạm dừng deploy Firebase để xử lý an toàn phiên CLI; website cũ tiếp tục hoạt động.

## Kiểm tra bản chuẩn bị

- 133/133 unit tests; lint/format và production build PASS.
- Kiểm thử build không có .git: dùng SHA hệ thống hợp lệ; thiếu/sai SHA bị từ chối.
- Đã chạy trên bản dist local với routing/header từ vercel.json: tên khoa mới ở thông tin đề tài/footer; giữ nguyên ngành/lớp, 4 thành viên; desktop/mobile; mở trực tiếp và refresh /simulate.
- Browser regression PASS: research-upgrade, lab-upgrade và vessel-quality (3D/giọt/reset/fullscreen, đồ thị, các cặp, dự đoán, import CSV/XLSX, Excel native chart, lịch sử local).
- Đây là kiểm thử build local; không phải bằng chứng Vercel đã triển khai.

Nguồn cấu hình: https://vercel.com/docs/project-configuration/vercel-json
