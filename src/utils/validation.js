const validation = (type, text) => {

    switch (type) {
        case 'name':
            var regex = /^[a-zA-Z\u0600-\u06FF\s]{2,}$/
            return regex?.test(text)
        case 'phone':
            var regex = /^[0-9]{6,14}$/
            return regex?.test(text)
        case 'email':
            var regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|co|in|org)$/
            return regex?.test(text)
        case 'url':
            var regex = /^((http(s?)?):\/\/)?([wW]{3}\.)?[a-zA-Z0-9\-.]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?$/g
            return regex?.test(text)
        case 'password':
            var regex = /^(?=.*[a-zA-Z\u0600-\u06FF])(?=.*\d)(?=.*[@$!%*?&])[a-zA-Z\u0600-\u06FF\d@$!%*?&]{8,}$/
            // /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$/
            return regex?.test(text)
    }
}

export default validation