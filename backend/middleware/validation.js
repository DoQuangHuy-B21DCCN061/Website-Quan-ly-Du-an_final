const validateEmail = (email) => {
    if (!email || email.trim() === '') {
        return { isValid: false, message: 'Email là bắt buộc' };
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
        return { isValid: false, message: 'Định dạng email không hợp lệ' };
    }
    
    if (email.trim().length > 256) {
        return { isValid: false, message: 'Email không được vượt quá 256 ký tự' };
    }
    
    return { isValid: true };
};

const validatePhoneNumber = (phone) => {
    if (!phone || phone.trim() === '') {
        return { isValid: true }; // Optional field
    }
    
    const phoneRegex = /^[0-9+\-\s()]{10,15}$/;
    if (!phoneRegex.test(phone.trim())) {
        return { isValid: false, message: 'Số điện thoại không hợp lệ' };
    }
    
    return { isValid: true };
};

const validateDate = (date, fieldName = 'Ngày') => {
    if (!date) {
        return { isValid: true }; // Optional field
    }
    
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(date)) {
        return { isValid: false, message: `Định dạng ${fieldName.toLowerCase()} không hợp lệ (YYYY-MM-DD)` };
    }
    
    const inputDate = new Date(date);
    if (isNaN(inputDate.getTime())) {
        return { isValid: false, message: `${fieldName} không hợp lệ` };
    }
    
    return { isValid: true };
};

const validateId = (id, fieldName = 'ID') => {
    const parsedId = parseInt(id);
    if (isNaN(parsedId) || parsedId < 1) {
        return { isValid: false, message: `${fieldName} không hợp lệ` };
    }
    
    return { isValid: true, value: parsedId };
};

const validateStringLength = (str, fieldName, maxLength = 256, isRequired = true) => {
    if (!str || str.trim() === '') {
        if (isRequired) {
            return { isValid: false, message: `${fieldName} là bắt buộc` };
        }
        return { isValid: true };
    }
    
    if (str.trim().length > maxLength) {
        return { isValid: false, message: `${fieldName} không được vượt quá ${maxLength} ký tự` };
    }
    
    return { isValid: true };
};

const validatePassword = (password) => {
    if (!password || password.length < 6) {
        return { isValid: false, message: 'Mật khẩu phải có ít nhất 6 ký tự' };
    }
    
    if (password.length > 256) {
        return { isValid: false, message: 'Mật khẩu không được vượt quá 256 ký tự' };
    }
    
    return { isValid: true };
};

const validateArray = (arr, fieldName, validator = null) => {
    if (!arr) {
        return { isValid: true }; // Optional field
    }
    
    if (!Array.isArray(arr)) {
        return { isValid: false, message: `${fieldName} phải là một mảng` };
    }
    
    if (validator) {
        for (let i = 0; i < arr.length; i++) {
            const result = validator(arr[i], `${fieldName}[${i}]`);
            if (!result.isValid) {
                return result;
            }
        }
    }
    
    return { isValid: true };
};

const validateNotFutureDate = (date, fieldName = 'Ngày') => {
    if (!date) {
        return { isValid: true }; // Optional field
    }
    
    const dateResult = validateDate(date, fieldName);
    if (!dateResult.isValid) {
        return dateResult;
    }
    
    const inputDate = new Date(date);
    const today = new Date();
    
    if (inputDate > today) {
        return { isValid: false, message: `${fieldName} không thể là ngày trong tương lai` };
    }
    
    return { isValid: true };
};

module.exports = {
    validateEmail,
    validatePhoneNumber,
    validateDate,
    validateId,
    validateStringLength,
    validatePassword,
    validateArray,
    validateNotFutureDate
};
