'use client'
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { toast } from "sonner"
import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form"
import z from "zod";
import RegisterForm from "./registerForm";
import { Loader2Icon } from "lucide-react";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"

// tạo type test API
type user = {
    id: number,
    email: string,
    password: string,
    token: string
}
// Quản lý nếu người dùng bỏ trống
const FormSchema = z.object({
    email: z.string().min(2, {
        message: "Vui lòng nhập Email để đăng nhập"
    }),
    password: z.string().min(5, {
        message: "Vui lòng nhập mật khẩu để tiếp tục"
    })
})

export default function LoginSheet() {
    // quản lý trạng thái pass và loading
    const [changeTypePass, setChangeTypePass] = useState("password")
    const [isLoading, setIsLoading] = useState(false);

    // hiện thông báo kết quả khi gọi API
    const showToast = (description: string) => {
        toast("Thông báo đăng nhập", {
            description,
            action: {
                label: "Đóng",
                onClick: () => toast.dismiss()
            }
        })
    }

    //Sự kiện gọi API khi submit
    const handleClick = async (dataForm: z.infer<typeof FormSchema>) => {
        setIsLoading(true);
        try {
            //gọi API login
            const res = await fetch(`https://68a970f4b115e67576eb26dc.mockapi.io/api/login/user?email=${dataForm.email}&password=${dataForm.password}`, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
                //body: JSON.stringify(dataForm),
            });
            console.log(dataForm.email);
            console.log(dataForm.password);
            const data: [user] = await res.json();

            if (res.ok) {
                showToast("Thành công token:" + data[0].token);
            }
            else {
                showToast("Thất bại");
            }
        } catch (error) {
            showToast("Lỗi kết nối server");
        } finally {
            setIsLoading(false);
        }
    }



    // Quản lý trạng thái form
    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })
    return (
        <Sheet >
            <SheetTrigger asChild>
                <Button variant="outline" className="bg-[#FF6900] w-1/3 hover:text-[#FF6900] font-semibold text-md hover:underline">Đăng nhập</Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="flex-col items-center space-y-5 h-full px-3">
                <SheetHeader>
                    <SheetTitle className="text-center text-3xl font-semibold text-[#FF6900]">Đăng nhập</SheetTitle>
                    <SheetDescription></SheetDescription>
                </SheetHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleClick)} className="grid w-full max-w-sm items-center gap-3 space-y-3">

                        {/* Email field */}
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-[#FF6900]">Email</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="email"
                                            placeholder="Email"
                                            {...field}
                                            className="border-[#FF6900]"
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Password field */}
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-[#FF6900]">Password</FormLabel>
                                    <FormControl>
                                        <Input
                                            type={`${changeTypePass}`}
                                            placeholder="Password"
                                            {...field}
                                            className="border-[#FF6900]"
                                        />
                                    </FormControl>

                                    <FormMessage />

                                    {/* CheckBox đổi type hiển thị pass*/}
                                    <div className="flex items-center gap-3">
                                        <Checkbox
                                            id="terms"
                                            className="border-[#FF6900]"
                                            onCheckedChange={(e) => {
                                                changeTypePass == "text" ? setChangeTypePass("password") : setChangeTypePass("text")
                                            }
                                            }></Checkbox>
                                        <Label htmlFor="terms">Hiện mật khẩu</Label>
                                    </div>

                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="bg-[#FF6900] max-w-sm w-full " disabled={isLoading}>
                            {isLoading ? (
                                <>
                                    <Loader2Icon className="animate-spin mr-2" />
                                    Đang đăng nhập...
                                </>
                            ) : (
                                <>
                                    Đăng nhập ngay
                                </>
                            )}
                        </Button>
                    </form>
                </Form>


                <p className="text-center text-[#FF6900] underline">Quên mật khẩu?</p>
                <div className="flex w-full justify-center items-center space-x-4">
                    <div className="h-0.5 w-1/6 bg-gray-300"></div>
                    <p className="text-sm font-semibold text-gray-400">Hoặc đăng nhập bằng</p>
                    <div className="h-0.5 w-1/6 bg-gray-300"></div>
                </div>
                <Button variant="outline" className="border-[#FF6900] text-[#FF6900] mx-auto">Đăng nhập với Google</Button>

                <SheetFooter>
                    <div className="flex space-x-2">
                        <p>Bạn chưa có tài khoản?  </p>
                        <RegisterForm />
                    </div>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    )
}