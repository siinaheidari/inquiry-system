'use client'


import {FC, PropsWithChildren} from "react";
import ReactQuery from "@/providers/react-query";
import HeroUiProvider from "@/providers/hero-ui";

const CombineProvider: FC<PropsWithChildren> = ({children}) => {
    return (
        <ReactQuery>
            <HeroUiProvider>
                {children}
            </HeroUiProvider>
        </ReactQuery>
    );
};

export default CombineProvider;
