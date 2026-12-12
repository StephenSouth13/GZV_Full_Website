"use client"

import { ProtectedRoute } from "@/components/admin/ProtectedRoute"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Database, ExternalLink, Mail, Wallet } from "lucide-react"
import Link from "next/link"

// Website gzv.one chưa có bảng giao dịch/doanh thu trong CSDL, nên trang này không hiển thị số liệu giả.
// Doanh thu, công nợ, hóa đơn được quản lý trong module ERP của GZV Web Service.
function FinanceContent() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Tài chính</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Website gzv.one hiện chưa lưu giao dịch, doanh thu hay chi phí trong cơ sở dữ liệu, nên trang này không hiển thị số liệu ước tính.
        </p>
      </div>

      <Card className="border border-slate-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Wallet className="h-5 w-5 text-[#ed1c24]" /> Quản lý tài chính trên GZV Web Service
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-gray-600 dark:text-gray-300">
          <p>
            Hóa đơn, thu chi, công nợ, kho và báo cáo lãi lỗ được vận hành trong module <strong>ERP</strong> của GZV Web Service
            (có thanh toán VietQR và báo cáo theo chi nhánh).
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="https://webservice.gzv.one/" target="_blank" rel="noopener">
              <Button className="bg-[#ed1c24] text-white hover:bg-[#c91218]">
                Mở GZV Web Service <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <a href="https://webservice.gzv.one/bang-gia" target="_blank" rel="noopener">
              <Button variant="outline">Xem module ERP & bảng giá</Button>
            </a>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border border-slate-200 dark:border-gray-700">
          <CardContent className="flex items-start gap-3 p-5 text-sm text-gray-600 dark:text-gray-300">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#ed1c24]" />
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">Yêu cầu tư vấn từ website</p>
              <p className="mt-1">Khách hàng tiềm năng gửi qua form liên hệ được lưu ở mục Tin liên hệ.</p>
              <Link href="/admin/contacts" className="mt-2 inline-block font-semibold text-[#ed1c24]">Mở Tin liên hệ →</Link>
            </div>
          </CardContent>
        </Card>
        <Card className="border border-slate-200 dark:border-gray-700">
          <CardContent className="flex items-start gap-3 p-5 text-sm text-gray-600 dark:text-gray-300">
            <Database className="mt-0.5 h-5 w-5 shrink-0 text-[#ed1c24]" />
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">Khi cần lưu giao dịch tại gzv.one</p>
              <p className="mt-1">Cần thêm bảng giao dịch (orders/transactions) có RLS trong Supabase trước khi bật báo cáo tại đây.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function FinancePage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <FinanceContent />
    </ProtectedRoute>
  )
}
