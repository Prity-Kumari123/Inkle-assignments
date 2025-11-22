import { Routes, Route } from 'react-router-dom';
import LandingComponent from '../components/TodoComponent/LandingComponent';

function Routers(props: any) {
    
    return (
            <>
            <Routes>
                <Route path="/" element={<LandingComponent />} />
                   
                    <Route path="*" element={<><h4 className='text-center my-5 text-danger'>Not Authorized</h4></>} />
            </Routes>
            </>
            
    );
}

export default Routers;