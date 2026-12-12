import { redirect } from "next/navigation"

// Khóa học được quản lý thật (bảng `courses`) tại /admin/training.
// Trang cũ chỉ lưu tạm trong bộ nhớ trình duyệt nên chuyển hướng để tránh mất dữ liệu.
export default function CoursesManagementPage() {
  redirect("/admin/training")
}
