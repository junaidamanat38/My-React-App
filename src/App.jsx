
import 'swiper/css';
import 'swiper/css/navigation';
import './css/custom.css';
import Home from './Pages/Home';
import Register from './Pages/Register';
import Shop from './Pages/Shop';
import SingleProduct from './Pages/SingleProduct';
import { BrowserRouter, Routes, Route, } from 'react-router-dom';
import LatestProducts from './Components/LatestProducts';
import Cart from './Pages/Cart';
import Free from './Pages/Free';
import NotFound from './Pages/NotFound';
import PopularProduct from './Components/PopularProduct';

export default function App() {
  return (
    <>

      <BrowserRouter>

        {
          <Routes>
            <Route element={<Free />}>
              <Route path="/" element={<Home />} />
              <Route path="/register" element={<Register />} />
              <Route path='/PopularProduct' element={<PopularProduct />} />
              <Route path='/LatestProducts' element={<LatestProducts />} />
              <Route path='/cart' element={<Cart />} />
              <Route path="/single-product/*" element={<SingleProduct />} />
              <Route path="/shop" element={<Shop />} />
              <Route path='/*' element={<NotFound />} />
            </Route>
          </Routes>

        }
      </BrowserRouter >
    </>
  )
}



