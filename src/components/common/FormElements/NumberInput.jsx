export default function NumberInput(props) {
    return (
        <>
            <input
                type="number"
                id={props.id}
                placeholder={props.placeholder}
                className={props.class}
            />
        </>
    )
}