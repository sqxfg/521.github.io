// 校验规则
////万能多选下拉框提示 
import {
    countNamePrefix
} from "@/api/system/orgAnizational";

export function validateMultipleRegular(rule, value, callback) {
    if (value.length < 1) {
        callback(new Error('请选择' + rule.regName));
    }
    return callback();
};
//万能输入框提示 
export function validateInputRegular(rule, value, callback) {

    if (!value) {
        callback(new Error('请输入' + rule.regName));
    }
    return callback();
};
//万能单选下拉框提示 
export function validateSelectRegular(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择' + rule.regName));
    }
    return callback();
};
//测评名称
export function validateTaskName(rule, value, callback) {
    if (!value) {
        callback(new Error('请输入测评名称'));
    }
    // 检查是否包含 !@#$%^&* 等特殊符号
    const forbiddenChars = /[!@#$%^&*]/;
    if (forbiddenChars.test(value)) {
        return callback(new Error('任务名称不能包含特殊符号（!@#$%^&*）'));
    }
    return callback();
};
// 各种时间
export function validateTime(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择时间'));
    }
    return callback();
};
//评价内容
export function validateDescribe(rule, value, callback) {
    if (!value) {
        callback(new Error('请输入评价描述'));
    }
    return callback();
}
//数据来源
export function validateSource(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择数据来源'));
    }
    return callback();
}
//预警程度
export function validateWarning(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择预警程度'));
    }
    return callback();
}
//人员
export function validatePersonnel(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择人员'));
    }
    return callback();
}
//咨询维度
export function validateDimension(rule, value, callback) {
    if (value.length < 1) {
        callback(new Error('请选择维度'));
    }
    return callback();
}


// 身份证校验函数（支持大陆+港澳台）
export function validateIdNumber(rule, value, callback) {
  if (!value) {
    return rule.required
      ? callback(new Error('请输入身份证号'))
      : callback();
  }

  value = value.trim();

  /* ---------- 1. 大陆 18 位：格式 + 校验码 ---------- */
  function checkMainland(s) {
    if (!/^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/.test(s))
      return false;
    const weights = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
    const tails = '10X98765432';
    let sum = 0;
    for (let i = 0; i < 17; i++) sum += +s[i] * weights[i];
    return tails[sum % 11] === s[17].toUpperCase();
  }

  /* ---------- 2. 其他地区：仅格式 ---------- */
  const patterns = [
    /^[HMTP]\d{8}$/,        // 香港、台湾（旧式）
    /^[A-Z]\d{9}$/,         // 台湾（新式）
    /^[SB]\d{6}\(\d\)$/,    // 澳门
    /^[A-Z]{2}\d{6}[0-9A]$/ // 香港（新式）
  ];

  const isValid =
    checkMainland(value) ||
    patterns.some(re => re.test(value));

  return isValid
    ? callback()
    : callback(new Error('请输入规范的身份证号'));
}
//所属组织
export function validateAffiliatedOrg(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择所属组织'));
    }
    return callback();
}
//组织类型
export function validateOrgType(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择组织类型'));
    }
    return callback();
}
//组织负责人
export function validateOrgPeople(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择组织负责人'));
    }
    return callback();
}
//上级组织
export function validateOrganization(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择上级组织'));
    }
    return callback();
}
//使用人姓名
export function validateAnotherUserName(rule, value, callback) {
    if (!value) {
        callback(new Error('请输入使用人姓名'));
    }
    return callback();
}
// //用户名
export function validateNickName(rule, value, callback) {
    if (value === null || value === undefined || value === '') {
        callback(new Error('账号不能为空'));
    } else if (value.length > 20) {
        callback(new Error('已超出账号最大长度'));
    }
    let reg = /^(?![0-9]+$)[0-9A-Za-z]{6,}$/
    if (!reg.test(value)) {
        callback(new Error('账号必须包含字母且大于6位数'));
    }
    return callback();
}
export function validateNickNameOther(rule, value, callback) {
    if (value === null || value === undefined || value === '') {
        callback(new Error('账号不能为空'));
    } else if ((value + rule.specificationVal).length > 30) {
        callback(new Error('已超出账号最大长度'));
    } else if ((value + rule.specificationVal).length < 6) {
        callback(new Error('账号必须大于6位数'));
    }
    return callback();
}
// 人员账号前缀
export function validateNamePrefix(rule, value, callback) {
    
    if (value === null || value === undefined || value === '') {
        return callback(new Error('人员账号前缀不能为空'));
    }
    if (value.length > 6 || value.length < 4) {
        return callback(new Error('人员账号前缀不可超出6位数或者小于4位数'));
    }

    if (rule.oldNamePrefix !== '' && value === rule.oldNamePrefix) {
        return callback();
    }
    // let reg = /^(?![0-9]+$)[0-9A-Za-z]{4,}$/
    // if (!reg.test(value)) {
    // 	return callback(new Error('人员账号前缀必须包含字母且大于4位数'));
    // }
    let reg = /^[a-zA-Z]+$/
    if (!reg.test(value)) {
        return callback(new Error('人员账号前缀必须纯字母组成'));
    }
    // 判断前缀是否存在
    countNamePrefix(value).then((res) => {
        setTimeout(re => {
            if (res.data !== 0) {
                return callback(new Error('该人员账号前缀已存在，请换一个试试'));
            } else {
                return callback();
            }
        }, 100)
    });
}
//角色名称
export function validateRoleName(rule, value, callback) {

    if (!value) {
        callback(new Error('请输入角色名称'));
    } else if (value.length > 30) {
        callback(new Error('已超出角色名称最大限度'));

    }
    return callback();
}
//姓名
export function validateUserName(rule, value, callback) {
    if (!value) {
        callback(new Error('请输入姓名'));
    } else if (value.length > 50) {
        callback(new Error('已超出姓名最大限度'));

    }
    return callback();
}
//分配角色
export function validateRole(rule, value, callback) {
    if (value.length < 1) {
        callback(new Error('请选择分配的角色'));
    }
    return callback();
};
//数据权限
export function validateDataPower(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择数据权限'));
    }
    return callback();
};
//坐席工号
export function validateJobNumber(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择坐席工号'));
    }
    return callback();
};
//咨询师介绍
export function validateCounselorIntroduce(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择咨询师介绍'));
    }
    return callback();
};

//手机号
export function validateTelNum(rule, value, callback) {
    // let reg = /^[1][3,4,5,6,7,8,9][0-9]{9}$/
    // if (rule.required) {
    //     if (value) {
    //         if (value.length != 11) {
    //             callback(new Error('请输入规范的手机号'));
    //         } else if (!reg.test(value)) {
    //             callback(new Error('请输入规范的手机号'));
    //         }
    //     } else {
    //         callback(new Error('手机号不能为空'));
    //     }
    // } else {
    //     if (value) {
    //         if (value.length != 11) {
    //             callback(new Error('请输入规范的手机号'));
    //         } else if (!reg.test(value)) {
    //             callback(new Error('请输入规范的手机号'));
    //         }
    //     }

    // }
    // return callback();
    const reg = /^[1][3,4,5,6,7,8,9][0-9]{9}$/
    if (value === undefined) {
        return callback()
    }
    if (value === '') {
        callback(new Error('请输入手机号'))
    } else {
        if ((!reg.test(value)) && value !== '') {
            callback(new Error('请输入正确的手机号'))
        } else {
            callback()
        }
    }

};
//上级单位
export function validateSuperiorOrg(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择上级单位'));
    }
    return callback();
};
// 单位性质
export function validateNature(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择单位性质'));
    }
    return callback();
};
//教育阶段
export function validateStage(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择教育阶段'));
    }
    return callback();
};
// 教育学制
export function validateEducational(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择教育学制'));
    }
    return callback();
};
//单位名称
export function validateOrgName(rule, value, callback) {
    if (!value) {
        callback(new Error('请输入单位名称'));
    }
    if (value.length > 50) {
        callback(new Error('已超出单位名称最大限度'));
    }
    return callback();
};
// 单位地址
export function validateAddress(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择单位地址'));
    }
    return callback();
};
// 合同期限
export function validateContracrDate(rule, value, callback) {
    if (!value) {
        callback(new Error('请选择合同期限'));
    }
    return callback();
};