const Input = ({label, name, id, type, value, onChange, ...props})=> {
    return(
        <div className="input-group">
            <label htmlFor={id}>
                {label}
            </label>
            <input name={name} type={type} id={id} value={value} onChange={onChange} {...props}  required/>
        </div>
    )
}

export default Input;