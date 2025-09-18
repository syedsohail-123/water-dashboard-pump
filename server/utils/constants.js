export const roles = {
    SUPER_ADMIN:"root",
    ADMIN:"admin",
    CONTROLLER:"controller",
    GUEST:"guest"
}

export const roleStatus = {
    PENDING:"pending",
    ACTIVE:"active",
    DEACTIVE:"deactive"
}

export const deviceStatus = {
    PENDING:"pending",
    ACTIVE:"active",
    DEACTIVE:"deactive"
}
export const device_Type = {
    PUMP:"pump",
    SUMP:"sump",
    VALVE:"valve",
    TANK:"tank"
}
export const parentType = {
    sump:null,
    pump: device_Type.SUMP,
    valve: device_Type.PUMP,
    tank: device_Type.VALVE
}
