
export const lineGroupPath = (groupId) => {
    return `line/groups/${groupId}/`
}
export const lineUserPath = (userId) => {
    return `line/${userId}/`
}
export const lineUserInGroupPath = (userId, groupId) => {
    return `line/groups/${groupId}/users/${userId}/`
}
export const lineGroupSurveyPath = (groupId, id) => {
    return lineGroupPath(groupId).concat(`survey/${id}/`)
}

export const lineGroupSurveyUserPath = (groupId, id, userId) => {
    return lineGroupSurveyPath(groupId, id).concat('members/').concat(userId)
}


const rtdbPath = () => {

}

export default rtdbPath