exports.IsUser = (request, response, next) => {
    if (request.user.role !== "user" && request.user.role !== "admin") {
        return response.json({
            success: false,
            message: "Akses Ditolak! Hanya untuk User."
        })
    }
    next()
}

exports.IsAdmin = (request, response, next) => {
    if (request.user.role !== "admin") {
        return response.json({
            success: false,
            message: "Akses Ditolak! Hanya Admin yang boleh masuk."
        })
    }
    next()
}

exports.IsOwner = (request, response, next) => {
    if (request.user.role !== "owner" && request.user.role !== "admin") {
        return response.json({
            success: false,
            message: "Akses Ditolak! Hanya untuk Owner."
        })
    }
    next()
}