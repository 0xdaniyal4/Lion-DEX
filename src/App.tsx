/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Swap from './pages/Swap';
import Liquidity from './pages/Liquidity';
import Pools from './pages/Pools';
import Portfolio from './pages/Portfolio';
import Staking from './pages/Staking';
import Faucet from './pages/Faucet';
import Docs from './pages/Docs';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="swap" element={<Swap />} />
          <Route path="liquidity" element={<Liquidity />} />
          <Route path="pools" element={<Pools />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="staking" element={<Staking />} />
          <Route path="faucet" element={<Faucet />} />
          <Route path="docs" element={<Docs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
