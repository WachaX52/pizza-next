"use client";

import LoginForm from "@/app/forms/login.form";
import RegistrationForm from "@/app/forms/registration.form";
import CustomModal from "@/components/common/modal";

interface IProps {
    isOpen: boolean;
    onClose: () => void;
}

const loginModal = ({isOpen, onClose}: IProps) => {
    return(
        <CustomModal isOpen={isOpen} onClose={onClose} title="Вхід">
            <LoginForm onSuccess={onClose}/>
        </CustomModal>
    )
}
export default loginModal;