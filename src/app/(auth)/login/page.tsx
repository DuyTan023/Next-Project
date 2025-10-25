
import LoginForm from "@/components/client-components/login/loginForm"
import LoginSheet from "@/components/client-components/login/loginSheet"
import { ArrowLeft } from 'lucide-react';
import Link from "next/link";
import RegisterForm from "@/components/client-components/login/registerForm";
import { PageTransition } from "@/components/client-components/client-views/page-transition";


export default function Login() {

    return (
        <PageTransition>

            <div className="grid h-screen w-screen grid-cols-1 grid-rows-1 bg-gradient-to-b from-orange-100 to-gray-100 md:grid-cols-2">
                <div className="relative  flex flex-col justify-center space-y-8 bg-[#FF6900] p-12 lg:p-24 text-white">
                    <Link href="/" className="absolute  top-7 left-7 bg-white p-1 rounded-full text-[#FF6900] hover:scale-125 transform transition-all duration-500 hover:bg-[#FF6900] hover:text-white hover:border-2 border-2">
                        <ArrowLeft></ArrowLeft>
                    </Link>

                    <div className="space-y-2">
                        <h1 className="text-4xl font-bold">T++ Store</h1>
                        <div className="h-1 w-20"></div>
                        <p className="text-lg">Trao niền tin nhận uy tính</p>
                    </div>
                    <p className="leading-loose">Chúng tôi mang đến những mẫu điện thoại , Laptop mới nhất, chính hãng, giá rõ ràng-không lo "đội giá". Đội ngũ trẻ trung nhiệt tình luôn sẵn sàng hỗ trợ bạn chọn đúng "Chân ái" công nghệ. <span>T++ Store là lựa chọn uy tín, thông minh, đúng đắn</span></p>

                    <div className="mt-24 flex justify-center space-x-6 font-bold text-white md:hidden">
                        <LoginSheet />
                        <div className="border-white border-1 flex items-center px-2 rounded-lg hover:bg-white hover:text-[#FF6900]">
                            <RegisterForm />
                        </div>

                    </div>
                </div>
                <LoginForm></LoginForm>
            </div>
        </PageTransition>
    )
}