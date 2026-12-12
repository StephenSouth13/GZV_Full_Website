import { redirect } from "next/navigation"

// Trang cũ đọc các bảng course_videos/course_materials/course_gallery không tồn tại trong CSDL.
// Khóa học (bảng `courses`) được chỉnh sửa tại /admin/training/[id].
export default function LegacyCourseDetailPage({ params }: { params: { id: string } }) {
  redirect("/admin/training/" + encodeURIComponent(params.id))
}
