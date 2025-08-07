import { useContext } from "react";
import { UserProgressContext } from "../store/userProgreesContext";
import Modal from "./UI/modal";


export default function ConfirmationModal({ }) {

    const useProgressCtx=useContext(UserProgressContext);
    console.log("ConfirmationModal", useProgressCtx.userProgress);
    return (
        <Modal open={useProgressCtx.userProgress=='SUBMIT'}>
                <div>Order placed</div>
        </Modal>
    )

}