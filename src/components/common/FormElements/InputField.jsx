export default function InputField(props) {
    return (
        <>
            <input
                type="text"
                placeholder={props.placeholder}
                className={props.class}
            />
        </>
    )
}