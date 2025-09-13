export default function TextArea(props) {
    return (
        <>
            <textarea
                placeholder={props.placeholder}
                type="text"
                id={props.id}
                name={props.name}
                rows={props.rows}
                className={props.class}
            ></textarea>
        </>
    )
}