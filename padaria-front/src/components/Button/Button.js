import style from "./Button.module.css"

function Button({text, onClick, button_style}){
    return(
        <>
       <button onClick = {onClick} className={`${style.defaultButton} ${button_style}`}>{text}</button >
        </>
    )
}

export default Button