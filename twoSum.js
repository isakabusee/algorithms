
function twoSum(nums, target){
    let object = {};
    for (let i=0; i<nums.length; i++){
        let result = target - nums[i];
        if (object[nums[i]] != null){
            return [object[nums[i]], i];
        } else {
            object[result] = i
        }
    }
}

console.log(twoSum([5,4,7,8,2], 6))