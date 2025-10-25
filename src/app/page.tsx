
import HeaderDesktop from "@/components/client-components/client-views/headers/header-desktop";
import HeaderMobile from "@/components/client-components/client-views/headers/header-mobile";
import { PageTransition } from "@/components/client-components/client-views/page-transition";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { Star } from "lucide-react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import React from "react" // Import React for using React.Fragment
const products = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    price: "29.990.000",
    originalPrice: "32.990.000",
    rating: 4.8,
    reviews: 1234,
    badge: "Bán chạy",
  },
  {
    id: 2,
    name: "MacBook Air M3",
    price: "28.990.000",
    originalPrice: "31.990.000",
    rating: 4.9,
    reviews: 856,
    badge: "Mới",
  },
  {
    id: 3,
    name: "iPad Pro 12.9 inch",
    price: "24.990.000",
    originalPrice: "27.990.000",
    rating: 4.7,
    reviews: 642,
    badge: "Giảm giá",
  },
  {
    id: 4,
    name: "AirPods Pro 2",
    price: "5.990.000",
    originalPrice: "6.990.000",
    rating: 4.6,
    reviews: 2341,
    badge: "Hot",
  },
  {
    id: 5,
    name: "Apple Watch Series 9",
    price: "8.990.000",
    originalPrice: "9.990.000",
    rating: 4.8,
    reviews: 1567,
    badge: "Trending",
  },
  {
    id: 6,
    name: "Samsung Galaxy S24 Ultra",
    price: "26.990.000",
    originalPrice: "29.990.000",
    rating: 4.7,
    reviews: 987,
    badge: "Mới",
  },
]
export default function Home() {
  return (
    <PageTransition>
      <div className="px-[clamp(1rem,7vw,15rem)] space-y-5">

        <HeaderDesktop />

        <HeaderMobile />

        {/* {phần body trang chủ} */}
        {/* Body */}
        <div className="mt-20 mx-auto max-w-8xl space-y-5">
          {/* Khuyến mãi 70% */}
          <div className="space-y-5 space-x-5 md:flex md:h-[440px]">
            <div className="grid w-full bg-gray-200 p-3   md:h-full md:w-3/4 md:grid-cols-2">
              <div className="flex h-full flex-col items-start justify-center space-y-3 md:space-y-3 pl-10">
                <p className="text-sm text-orange-300">Widesceen 4k...</p>
                <p className="text-[clamp(2rem,3vw,3.5rem)]">Công nghệ đột phá và tiên tiến abc</p>
                <p className="text-sm font-bold text-gray-400">Sang trọng hiện đại hấp dẫn</p>
                <div className="flex space-x-5">
                  <div className="text-[clamp(1rem,2vw,2.5rem)] font-semibold text-orange-400">
                    <p>Ưu đãi</p>
                    <p>70%</p>
                  </div>
                  <div className="text-[clamp(1.5rem,2.5vw,3rem)]">
                    <p className="font-semibold text-orange-400">3,000,000đ</p>
                    <p className="text-[clamp(1rem,2vw,2.5rem)] text-gray-400 line-through">10,000,000đ</p>
                  </div>
                </div>
                <Button>Mua ngay</Button>
              </div>
              <div className="flex min-h-[250px] items-center justify-center">
                <img
                  src="https://themexriver.com/wp/radios/wp-content/uploads/2022/09/img_56.png"
                  className="w-full h-auto max-w-[30rem] px-5 "
                />
              </div>
            </div>
            <div className="flex h-1/3  items-center justify-center space-y-2 space-x-3 bg-gray-200 p-3 md:h-full md:w-[295px] md:flex-col">
              <div className="flex flex-col items-start justify-center space-y-3 md:space-y-0.5">
                <p className="text-[clamp(1rem,2vw,2.5rem)]">Công nghệ đột phá và tiên tiến</p>
                <p className="text-sm font-bold text-gray-400">Sang trọng hiện đại hấp dẫn</p>
                <div className="flex space-x-5 text-[clamp(1rem,1.5vw,2rem)] ">
                  <div className="font-semibold text-orange-400">
                    <p>Giảm</p>
                    <p>70%</p>
                  </div>
                  <div>
                    <p className="font-semibold text-orange-400">3,000,000đ</p>
                    <p className="text-[clamp(0.75rem,1vw,1.5rem)]  text-gray-400 line-through">10,000,000đ</p>
                  </div>
                </div>
                <Button>Mua ngay</Button>
              </div>
              <img
                src="https://themexriver.com/wp/radios/wp-content/uploads/2022/09/img_57.png"
                className="w-full h-auto max-w-[8rem] max-h-[12rem]"
              />
            </div>
          </div>

          {/* {Phần 4 item ngang} */}
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">

            {/* Child item 1 */}
            {
              Array(4).fill({
                img: "https://themexriver.com/wp/radios/wp-content/uploads/2022/09/img_59.png",
              }).map((item, index) => (
                <div className="grid grid-cols-2 items-center bg-gray-100 p-3" key={index}>
                  <img
                    src={item.img}
                    alt=""
                    className="h-32 w-32"
                  />

                  <div className="space-y-2">
                    <p className="text-xl">Laptop</p>
                    <p className="text-sm font-semibold">Đa dạng</p>
                    <div className="flex space-x-1 text-sm font-semibold text-orange-400 md:text-lg">
                      <p>Ưu đãi</p>
                      <p>65%</p>
                    </div>
                    <Button className="text-[clamp(0.75rem,1vw,1.5rem)]">Mua ngay</Button>
                  </div>
                </div>
              ))
            }
          </div>
          {/* {Phần trượt}
          <div className="w-full max-w-7xl mx-auto">
            <p className="font-bold mb-1 underline text-orange-500">Sản phẩm mới</p>
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-2 md:-ml-4">
                {products.map((product) => (
                  <CarouselItem key={product.id} className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                    <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                      <CardContent className="p-0 pl-2">
                        <div className="relative">
                          <img
                            src="https://themexriver.com/wp/radios/wp-content/uploads/2022/09/img_56.png"
                            alt={product.name}
                            className="w-8/12 h-40 mx-auto"
                          />
                          <Badge variant="secondary" className="absolute top-3 left-3 bg-primary text-primary-foreground">
                            {product.badge}
                          </Badge>
                        </div>

                        <div className="p-4 space-y-3">
                          <h3 className="font-semibold text-lg text-foreground line-clamp-2">{product.name}</h3>

                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              <ShoppingCart className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{product.rating}</span>
                            </div>
                            <span className="text-sm text-muted-foreground">({product.reviews} đánh giá)</span>
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-xl font-bold text-primary">{product.price}₫</span>
                              <span className="text-sm text-muted-foreground line-through">{product.originalPrice}₫</span>
                            </div>
                            <div className="text-sm text-green-600 font-medium">
                              Tiết kiệm{" "}
                              {(
                                Number.parseInt(product.originalPrice.replace(/\./g, "")) -
                                Number.parseInt(product.price.replace(/\./g, ""))
                              ).toLocaleString()}
                              ₫
                            </div>
                          </div>

                          <Button className="w-full" size="sm">
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Thêm vào giỏ
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="md:flex -left-5 w-10 h-10" />
              <CarouselNext className="md:flex -right-5 w-10 h-10" />
            </Carousel>
          </div> */}

          <div className="w-full font-semibold">
            <Carousel
              opts={{
                align: "start",
              }}
              className="w-full max-w-7xl"
            >
              <CarouselContent>
                {products.map((product) => (
                  <CarouselItem key={product.id} className="basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                    <div className="p-1">
                      <Card>
                        <CardContent className="aspect-square items-center p-4">
                          <div className="">
                            <Badge>{product.badge}</Badge>
                            <img src="https://themexriver.com/wp/radios/wp-content/uploads/2022/09/img_56.png" alt="Hình sản phẩm" className="w-full mx-auto" />
                          </div>
                          <p className="text-lg">{product.name}</p>
                          <div className="flex items-center text-gray-400 text-sm space-x-3">
                            <div className="flex items-center">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <p>{product.rating}</p>
                            </div>
                            <p>({product.reviews} đánh giá)</p>
                          </div>
                          <div className="flex">
                            <p>{product.price} ₫</p>
                            <p className="line-through">{product.originalPrice} ₫</p>
                          </div>
                          <p>Tiết kiệm {(Number.parseInt(product.originalPrice.replace(/\./g, "")) - Number.parseInt(product.price.replace(/\./g, ""))).toLocaleString()} ₫</p>
                          <div className="grid grid-cols-2 items-center justify-center space-x-2">
                            <Button>Mua ngay</Button>
                            <Button >
                              <ShoppingCart />
                              Thêm vào giỏ
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="ml-6 w-12 h-12" />
              <CarouselNext className="mr-6 w-12 h-12" />
            </Carousel>
          </div>


          {/* {Phần 4 item ngang} */}
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">

            {/* Child item 1 */}
            {
              Array(4).fill({
                img: "https://themexriver.com/wp/radios/wp-content/uploads/2022/09/img_59.png",
              }).map((item, index) => (
                <div className="grid grid-cols-2 items-center bg-gray-100 p-3" key={index}>
                  <img
                    src={item.img}
                    alt=""
                    className="h-32 w-32"
                  />

                  <div className="space-y-2">
                    <p className="text-xl">Laptop</p>
                    <p className="text-sm font-semibold">Đa dạng</p>
                    <div className="flex space-x-1 text-sm font-semibold text-orange-400 md:text-lg">
                      <p>Ưu đãi</p>
                      <p>65%</p>
                    </div>
                    <Button className="text-[clamp(0.75rem,1vw,1.5rem)]">Mua ngay</Button>
                  </div>
                </div>
              ))
            }
          </div>
        </div>
      </div>



    </PageTransition >
  );
}
