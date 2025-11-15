import dynamic from "next/dynamic";
import banner1 from "../../../public/images/banners/banner1.png"
import banner2 from "../../../public/images/banners/banner2.png"
import banner3 from "../../../public/images/banners/banner3.png"
import {Image} from "@heroui/image";


const SwiperFull = dynamic(() => import("@/components/ui/swiper"), {
    ssr: false,
});


const Slider = () => {
    return (
        <>
            <SwiperFull
                effect="coverflow"
                slides={[
                    <Image src={banner1?.src}/>

                ]}
            />
        </>
    );
};

export default Slider;
