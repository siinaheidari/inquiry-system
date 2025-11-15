'use client';

import { HeroUIProvider } from '@heroui/react';
import {FC, PropsWithChildren} from 'react';



const HeroUiProvider: FC<PropsWithChildren> = ({children}) => (
  <HeroUIProvider>

      {children}

  </HeroUIProvider>
);

export default HeroUiProvider;
