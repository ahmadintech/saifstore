export default function ApplicationLogo(props: any) {
    return (
        <img
            src="/images/logo.png"
            alt="Alhakeem Bookstore Logo"
            {...props}
            className={`object-contain ${props.className || "h-16 w-auto"}`}
        />
    );
}
