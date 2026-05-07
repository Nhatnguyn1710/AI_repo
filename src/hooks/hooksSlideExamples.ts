// ĐẦU RA CỦA CÁC VÍ DỤ CODE TRONG SLIDE WEEK 2
// File này chỉ ghi kết quả sau khi các đoạn code ví dụ chạy.

// 1. useState
// Code ví dụ cập nhật form bằng setForm({ ...form, [e.target.name]: e.target.value }).
//
// Đầu ra:
// - Trước: { ten: "", email: "", tuoi: "" }
// - Nhập input name="ten" value="Nhật"
// - Sau:   { ten: "Nhật", email: "", tuoi: "" }
//
// - Nhập tiếp input name="email" value="nhat@gmail.com"
// - Sau: { ten: "Nhật", email: "nhat@gmail.com", tuoi: "" }




// 2. useReducer
// Code ví dụ có action "THEM" và "XOA".
//
// Đầu ra:
// - State ban đầu: []
// - dispatch({ type: "THEM", payload: { id: 1, text: "Học React" } })
// - State sau: [{ id: 1, text: "Học React" }]
//
// - dispatch({ type: "XOA", payload: 1 })
// - State sau: []


//... lấy hết phần còn lại / trải hết dữ liệu ra




// 3. useEffect
// Code ví dụ gọi API và cập nhật users/loading/error.
//
// Đầu ra khi API thành công:
// - Trước khi gọi API: users = [], loading = true, error = null
// - API trả về: [{ id: 1, name: "An" }]
// - Sau khi gọi API: users = [{ id: 1, name: "An" }], loading = false, error = null
//
// Đầu ra khi API thất bại:
// - users = []
// - loading = false
// - error = "Lỗi tải dữ liệu"




// 4. useRef
// Code ví dụ inputRef.current.focus().
//
// Đầu ra:
// - Trước khi bấm nút: input chưa được focus.
// - Sau khi bấm nút Focus: con trỏ nhập liệu nằm trong ô input.
// - Không có dữ liệu mới hiển thị ra màn hình.



// 5. useMemo
// Code ví dụ lọc danhSach theo tuKhoa.
//
// Đầu ra:
// - danhSach = [{ ten: "An" }, { ten: "Bình" }, { ten: "Anh" }]
// - tuKhoa = "An"
// - ketQua = [{ ten: "An" }, { ten: "Anh" }]



// 6. useCallback
// Code ví dụ handleXoa(id).
//
// Đầu ra:
// - Trước: items = [{ id: 1, text: "A" }, { id: 2, text: "B" }]
// - Gọi: handleXoa(1)
// - Sau: items = [{ id: 2, text: "B" }]



// 7. useContext
// Code ví dụ ThemeCtx.Provider truyền value.
//
// Đầu ra:
// - Nếu Provider value="dark"
// - ConComponent render: <p>Theme: dark</p>
//
// - Nếu Provider value="light"
// - ConComponent render: <p>Theme: light</p>

export {};
