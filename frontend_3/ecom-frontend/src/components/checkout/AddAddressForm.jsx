import React from 'react'
import InputField from "../shared/InputField";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector} from "react-redux"; 
import { FaAddressCard } from "react-icons/fa";
import { toast } from "react-hot-toast";
import { addUpdateUserAddress } from "../../store/actions"


export const AddAddressForm = ({address, setOpenAddressModal}) => {
    const dispatch = useDispatch();
    const { btnLoader } = useSelector((state) => state.errors);
    const {
        register ,
        handleSubmit,
        reset,
        formState: {errors},
    } = useForm({
        mode:"onTouched",
    });

    const onSaveAddressHandler = async (data) => {
        dispatch(addUpdateUserAddress(
            data,
            toast,
            address?.addressId,
            setOpenAddressModal
        ));
    };

  return (
    <div className="flex justify-center items-center min-h-fit bg-gray-100 p-3">
    <form
    onSubmit={handleSubmit(onSaveAddressHandler)}
    className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md" >
         <div className="flex justify-center items-center mb-4 font-semibold text-2xl text-slate-800 pv-2 px-4 " >
             <FaAddressCard className="mr-2 text-2xl"/>
            Add Address
         </div>
      
         <div className="flex flex-col gap-4">
             <InputField
                 label="Enter Building Name"
                 required
                 id="buildingName"
                 type="text"
                 message="*Building Name is required"
                 placeholder="Enter your building name"
                 register={register}
                 errors={errors}
                 />

             <InputField
                 label="City"
                 required
                 id="city"
                 type="text"
                 message="*City is required"
                 placeholder="Enter your city"
                 register={register}
                 errors={errors}
                 />

             <InputField
                 label="State"
                 required
                 id="state"
                 type="text"
                 message="*State is required"
                 placeholder="Enter your state"
                 register={register}
                 errors={errors}
                 />

             <InputField
                 label="Pincode"
                 required
                 id="Pincode"
                 type="text"
                 message="*Pincode is required"
                 placeholder="Enter your Pincode"
                 register={register}
                 errors={errors}
                 />

             <InputField
                 label="Street"
                 required
                 id="Street"
                 type="text"
                 message="*Street is required"
                 placeholder="Enter your Street"
                 register={register}
                 errors={errors}
                 />
             <InputField
                 label="Country"
                 required
                 id="Country"
                 type="text"
                 message="*Country is required"
                 placeholder="Enter your Country"
                 register={register}
                 errors={errors}
                 />
                 </div>

                 <button
                     disabled={btnLoader}
                     className="text-white bg-customBlue px-4 py-2 rounded-md mt-4 "
                     type="submit">
                         {btnLoader ? (
                            <> Loading...</>
                         ):(
                             <>Save</>
                         )}
                         
                 </button>
    </form>
 </div>
  )
}

export default AddAddressForm;
