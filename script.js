// 注册Chart.js插件
Chart.register(ChartDataLabels);

// 资产数据存储
let assets = JSON.parse(localStorage.getItem('assets')) || [];
// 初始化分类数据，从字符串数组转换为对象数组
function initCategoryData() {
    // 资产分类
    const storedCategories = localStorage.getItem('categories');
    if (storedCategories) {
        const parsed = JSON.parse(storedCategories);
        if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === 'string') {
            // 转换为对象数组
            categories = parsed.map(category => {
                let bgColor, textColor;
                // 设置默认颜色
                if (category === '安全') {
                    bgColor = 'rgb(224, 242, 241)';
                    textColor = 'rgb(0, 105, 92)';
                } else if (category === '稳健') {
                    bgColor = 'rgb(227, 234, 245)';
                    textColor = 'rgb(44, 87, 176)';
                } else if (category === '高风险') {
                    bgColor = 'rgb(229, 246, 233)';
                    textColor = 'rgb(34, 139, 34)';
                } else {
                    const color = getCategoryColor(category);
                    bgColor = color;
                    textColor = 'white';
                }
                return { name: category, color: textColor, bgColor: bgColor, textColor: textColor };
            });
            localStorage.setItem('categories', JSON.stringify(categories));
        } else {
            // 确保现有对象包含bgColor和textColor
            categories = parsed.map(category => {
                let bgColor, textColor;
                const categoryName = category.name || category;
                // 设置默认颜色
                if (categoryName === '安全') {
                    bgColor = 'rgb(224, 242, 241)';
                    textColor = 'rgb(0, 105, 92)';
                } else if (categoryName === '稳健') {
                    bgColor = 'rgb(227, 234, 245)';
                    textColor = 'rgb(44, 87, 176)';
                } else if (categoryName === '高风险') {
                    bgColor = 'rgb(229, 246, 233)';
                    textColor = 'rgb(34, 139, 34)';
                } else {
                    bgColor = category.bgColor || category.color || getCategoryColor(categoryName);
                    textColor = category.textColor || 'white';
                }
                return {
                    name: categoryName,
                    color: textColor,
                    bgColor: bgColor,
                    textColor: textColor
                };
            });
        }
    } else {
        categories = [
            { name: '安全', color: 'rgb(0, 105, 92)', bgColor: 'rgb(224, 242, 241)', textColor: 'rgb(0, 105, 92)' },
            { name: '稳健', color: 'rgb(44, 87, 176)', bgColor: 'rgb(227, 234, 245)', textColor: 'rgb(44, 87, 176)' },
            { name: '高风险', color: 'rgb(34, 139, 34)', bgColor: 'rgb(229, 246, 233)', textColor: 'rgb(34, 139, 34)' }
        ];
        localStorage.setItem('categories', JSON.stringify(categories));
    }
    
    // 资产类型
    // 强制使用新的默认值
    assetTypes = [
        { name: '金融资产', value: 'financialAsset', color: 'rgb(0, 105, 92)', bgColor: 'rgb(224, 242, 241)', textColor: 'rgb(0, 105, 92)' },
        { name: '固定资产', value: 'fixedAsset', color: 'rgb(44, 87, 176)', bgColor: 'rgb(227, 234, 245)', textColor: 'rgb(44, 87, 176)' },
        { name: '负债', value: 'liability', color: 'rgb(255, 87, 34)', bgColor: 'rgb(255, 228, 225)', textColor: 'rgb(255, 87, 34)' },
        { name: '应收款', value: 'receivable', color: 'rgb(255, 165, 0)', bgColor: 'rgb(255, 243, 205)', textColor: 'rgb(255, 165, 0)' }
    ];
    localStorage.setItem('assetTypes', JSON.stringify(assetTypes));
    
    // 固定资产分类
    const storedFixedAssetCategories = localStorage.getItem('fixedAssetCategories');
    if (storedFixedAssetCategories) {
        const parsed = JSON.parse(storedFixedAssetCategories);
        if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === 'string') {
            // 转换为对象数组
            fixedAssetCategories = parsed.map(category => {
                let bgColor, textColor;
                // 设置默认颜色
                if (category === '一线房产') {
                    bgColor = 'rgb(224, 242, 241)';
                    textColor = 'rgb(0, 105, 92)';
                } else if (category === '车位') {
                    bgColor = 'rgb(227, 234, 245)';
                    textColor = 'rgb(44, 87, 176)';
                } else if (category === '汽车') {
                    bgColor = 'rgb(229, 246, 233)';
                    textColor = 'rgb(34, 139, 34)';
                } else if (category === '农村宅基地') {
                    bgColor = 'rgb(255, 243, 205)';
                    textColor = 'rgb(255, 165, 0)';
                } else if (category === '黄金') {
                    bgColor = 'rgb(255, 228, 196)';
                    textColor = 'rgb(210, 105, 30)';
                } else {
                    const color = getCategoryColor(category);
                    bgColor = color;
                    textColor = 'white';
                }
                return { name: category, color: textColor, bgColor: bgColor, textColor: textColor };
            });
            localStorage.setItem('fixedAssetCategories', JSON.stringify(fixedAssetCategories));
        } else {
            // 确保现有对象包含bgColor和textColor
            fixedAssetCategories = parsed.map(category => {
                let bgColor, textColor;
                const categoryName = category.name || category;
                // 设置默认颜色
                if (categoryName === '一线房产') {
                    bgColor = 'rgb(224, 242, 241)';
                    textColor = 'rgb(0, 105, 92)';
                } else if (categoryName === '车位') {
                    bgColor = 'rgb(227, 234, 245)';
                    textColor = 'rgb(44, 87, 176)';
                } else if (categoryName === '汽车') {
                    bgColor = 'rgb(229, 246, 233)';
                    textColor = 'rgb(34, 139, 34)';
                } else if (categoryName === '农村宅基地') {
                    bgColor = 'rgb(255, 243, 205)';
                    textColor = 'rgb(255, 165, 0)';
                } else if (categoryName === '黄金') {
                    bgColor = 'rgb(255, 228, 196)';
                    textColor = 'rgb(210, 105, 30)';
                } else {
                    bgColor = category.bgColor || category.color || getCategoryColor(categoryName);
                    textColor = category.textColor || 'white';
                }
                return {
                    name: categoryName,
                    color: textColor,
                    bgColor: bgColor,
                    textColor: textColor
                };
            });
        }
    } else {
        fixedAssetCategories = [
            { name: '一线房产', color: 'rgb(0, 105, 92)', bgColor: 'rgb(224, 242, 241)', textColor: 'rgb(0, 105, 92)' },
            { name: '车位', color: 'rgb(44, 87, 176)', bgColor: 'rgb(227, 234, 245)', textColor: 'rgb(44, 87, 176)' },
            { name: '汽车', color: 'rgb(34, 139, 34)', bgColor: 'rgb(229, 246, 233)', textColor: 'rgb(34, 139, 34)' },
            { name: '农村宅基地', color: 'rgb(255, 165, 0)', bgColor: 'rgb(255, 243, 205)', textColor: 'rgb(255, 165, 0)' },
            { name: '黄金', color: 'rgb(210, 105, 30)', bgColor: 'rgb(255, 228, 196)', textColor: 'rgb(210, 105, 30)' }
        ];
        localStorage.setItem('fixedAssetCategories', JSON.stringify(fixedAssetCategories));
    }
    
    // 收入分类
    const storedIncomeCategories = localStorage.getItem('incomeCategories');
    if (storedIncomeCategories) {
        const parsed = JSON.parse(storedIncomeCategories);
        if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === 'string') {
            // 转换为对象数组
            incomeCategories = parsed.map(category => {
                let bgColor, textColor;
                // 设置默认颜色
                if (category === '工资') {
                    bgColor = 'rgb(224, 242, 241)';
                    textColor = 'rgb(0, 105, 92)';
                } else if (category === '理财') {
                    bgColor = 'rgb(227, 234, 245)';
                    textColor = 'rgb(44, 87, 176)';
                } else if (category === '父母赞助') {
                    bgColor = 'rgb(229, 246, 233)';
                    textColor = 'rgb(34, 139, 34)';
                } else if (category === '其他') {
                    bgColor = 'rgb(255, 243, 205)';
                    textColor = 'rgb(255, 165, 0)';
                } else {
                    const color = getCategoryColor(category);
                    bgColor = color;
                    textColor = 'white';
                }
                return { name: category, color: textColor, bgColor: bgColor, textColor: textColor };
            });
            localStorage.setItem('incomeCategories', JSON.stringify(incomeCategories));
        } else {
            // 确保现有对象包含bgColor和textColor
            incomeCategories = parsed.map(category => {
                let bgColor, textColor;
                const categoryName = category.name || category;
                // 设置默认颜色
                if (categoryName === '工资') {
                    bgColor = 'rgb(224, 242, 241)';
                    textColor = 'rgb(0, 105, 92)';
                } else if (categoryName === '理财') {
                    bgColor = 'rgb(227, 234, 245)';
                    textColor = 'rgb(44, 87, 176)';
                } else if (categoryName === '父母赞助') {
                    bgColor = 'rgb(229, 246, 233)';
                    textColor = 'rgb(34, 139, 34)';
                } else if (categoryName === '其他') {
                    bgColor = 'rgb(255, 243, 205)';
                    textColor = 'rgb(255, 165, 0)';
                } else {
                    bgColor = category.bgColor || category.color || getCategoryColor(categoryName);
                    textColor = category.textColor || 'white';
                }
                return {
                    name: categoryName,
                    color: textColor,
                    bgColor: bgColor,
                    textColor: textColor
                };
            });
        }
    } else {
        incomeCategories = [
            { name: '工资', color: 'rgb(0, 105, 92)', bgColor: 'rgb(224, 242, 241)', textColor: 'rgb(0, 105, 92)' },
            { name: '理财', color: 'rgb(44, 87, 176)', bgColor: 'rgb(227, 234, 245)', textColor: 'rgb(44, 87, 176)' },
            { name: '父母赞助', color: 'rgb(34, 139, 34)', bgColor: 'rgb(229, 246, 233)', textColor: 'rgb(34, 139, 34)' },
            { name: '其他', color: 'rgb(255, 165, 0)', bgColor: 'rgb(255, 243, 205)', textColor: 'rgb(255, 165, 0)' }
        ];
        localStorage.setItem('incomeCategories', JSON.stringify(incomeCategories));
    }
    
    // 支出分类
    const storedExpenseCategories = localStorage.getItem('expenseCategories');
    if (storedExpenseCategories) {
        const parsed = JSON.parse(storedExpenseCategories);
        if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === 'string') {
            // 转换为对象数组
            expenseCategories = parsed.map(category => {
                let bgColor, textColor;
                // 设置默认颜色
                if (category === '日常消费') {
                    bgColor = 'rgb(224, 242, 241)';
                    textColor = 'rgb(0, 105, 92)';
                } else if (category === '房贷') {
                    bgColor = 'rgb(227, 234, 245)';
                    textColor = 'rgb(44, 87, 176)';
                } else if (category === '固定资产') {
                    bgColor = 'rgb(229, 246, 233)';
                    textColor = 'rgb(34, 139, 34)';
                } else {
                    const color = getCategoryColor(category);
                    bgColor = color;
                    textColor = 'white';
                }
                return { name: category, color: textColor, bgColor: bgColor, textColor: textColor };
            });
            localStorage.setItem('expenseCategories', JSON.stringify(expenseCategories));
        } else {
            // 确保现有对象包含bgColor和textColor
            expenseCategories = parsed.map(category => {
                let bgColor, textColor;
                const categoryName = category.name || category;
                // 设置默认颜色
                if (categoryName === '日常消费') {
                    bgColor = 'rgb(224, 242, 241)';
                    textColor = 'rgb(0, 105, 92)';
                } else if (categoryName === '房贷') {
                    bgColor = 'rgb(227, 234, 245)';
                    textColor = 'rgb(44, 87, 176)';
                } else if (categoryName === '固定资产') {
                    bgColor = 'rgb(229, 246, 233)';
                    textColor = 'rgb(34, 139, 34)';
                } else {
                    bgColor = category.bgColor || category.color || getCategoryColor(categoryName);
                    textColor = category.textColor || 'white';
                }
                return {
                    name: categoryName,
                    color: textColor,
                    bgColor: bgColor,
                    textColor: textColor
                };
            });
        }
    } else {
        expenseCategories = [
            { name: '日常消费', color: 'rgb(0, 105, 92)', bgColor: 'rgb(224, 242, 241)', textColor: 'rgb(0, 105, 92)' },
            { name: '房贷', color: 'rgb(44, 87, 176)', bgColor: 'rgb(227, 234, 245)', textColor: 'rgb(44, 87, 176)' },
            { name: '固定资产', color: 'rgb(34, 139, 34)', bgColor: 'rgb(229, 246, 233)', textColor: 'rgb(34, 139, 34)' }
        ];
        localStorage.setItem('expenseCategories', JSON.stringify(expenseCategories));
    }
    
    // 待办事项分类
    const storedTodoCategories = localStorage.getItem('todoCategories');
    if (storedTodoCategories) {
        const parsed = JSON.parse(storedTodoCategories);
        if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === 'string') {
            // 转换为对象数组
            todoCategories = parsed.map(category => {
                let bgColor, textColor;
                // 设置默认颜色
                if (category === '财务') {
                    bgColor = 'rgb(232, 245, 233)';
                    textColor = 'rgb(46, 125, 50)';
                } else if (category === '纪念日') {
                    bgColor = 'rgb(252, 228, 236)';
                    textColor = 'rgb(198, 40, 90)';
                } else if (category === '医疗') {
                    bgColor = 'rgb(225, 245, 254)';
                    textColor = 'rgb(2, 136, 209)';
                } else {
                    const color = getCategoryColor(category);
                    bgColor = color;
                    textColor = 'white';
                }
                return { name: category, color: textColor, bgColor: bgColor, textColor: textColor };
            });
            localStorage.setItem('todoCategories', JSON.stringify(todoCategories));
        } else {
            // 确保现有对象包含bgColor和textColor
            todoCategories = parsed.map(category => {
                let bgColor, textColor;
                const categoryName = category.name || category;
                // 设置默认颜色
                if (categoryName === '财务') {
                    bgColor = 'rgb(232, 245, 233)';
                    textColor = 'rgb(46, 125, 50)';
                } else if (categoryName === '纪念日') {
                    bgColor = 'rgb(252, 228, 236)';
                    textColor = 'rgb(198, 40, 90)';
                } else if (categoryName === '医疗') {
                    bgColor = 'rgb(225, 245, 254)';
                    textColor = 'rgb(2, 136, 209)';
                } else {
                    bgColor = category.bgColor || category.color || getCategoryColor(categoryName);
                    textColor = category.textColor || 'white';
                }
                return {
                    name: categoryName,
                    color: textColor,
                    bgColor: bgColor,
                    textColor: textColor
                };
            });
        }
    } else {
        todoCategories = [
            { name: '财务', color: 'rgb(46, 125, 50)', bgColor: 'rgb(232, 245, 233)', textColor: 'rgb(46, 125, 50)' },
            { name: '纪念日', color: 'rgb(198, 40, 90)', bgColor: 'rgb(252, 228, 236)', textColor: 'rgb(198, 40, 90)' },
            { name: '医疗', color: 'rgb(2, 136, 209)', bgColor: 'rgb(225, 245, 254)', textColor: 'rgb(2, 136, 209)' }
        ];
        localStorage.setItem('todoCategories', JSON.stringify(todoCategories));
    }
    
    // 保险分类
    const storedInsuranceCategories = localStorage.getItem('insuranceCategories');
    if (storedInsuranceCategories) {
        const parsed = JSON.parse(storedInsuranceCategories);
        if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === 'string') {
            // 转换为对象数组
            insuranceCategories = parsed.map(category => {
                let bgColor, textColor;
                // 设置默认颜色
                if (category === '医保') {
                    bgColor = 'rgb(224, 242, 241)';
                    textColor = 'rgb(0, 105, 92)';
                } else if (category === '车险') {
                    bgColor = 'rgb(227, 234, 245)';
                    textColor = 'rgb(44, 87, 176)';
                } else if (category === '意外险') {
                    bgColor = 'rgb(229, 246, 233)';
                    textColor = 'rgb(34, 139, 34)';
                } else if (category === '医疗险') {
                    bgColor = 'rgb(255, 243, 205)';
                    textColor = 'rgb(255, 165, 0)';
                } else if (category === '重疾险') {
                    bgColor = 'rgb(255, 228, 196)';
                    textColor = 'rgb(210, 105, 30)';
                } else if (category === '寿险') {
                    bgColor = 'rgb(230, 230, 250)';
                    textColor = 'rgb(106, 90, 205)';
                } else {
                    const color = getCategoryColor(category);
                    bgColor = color;
                    textColor = 'white';
                }
                return { name: category, color: textColor, bgColor: bgColor, textColor: textColor };
            });
            localStorage.setItem('insuranceCategories', JSON.stringify(insuranceCategories));
        } else {
            // 确保现有对象包含bgColor和textColor
            insuranceCategories = parsed.map(category => {
                let bgColor, textColor;
                const categoryName = category.name || category;
                // 设置默认颜色
                if (categoryName === '医保') {
                    bgColor = 'rgb(224, 242, 241)';
                    textColor = 'rgb(0, 105, 92)';
                } else if (categoryName === '车险') {
                    bgColor = 'rgb(227, 234, 245)';
                    textColor = 'rgb(44, 87, 176)';
                } else if (categoryName === '意外险') {
                    bgColor = 'rgb(229, 246, 233)';
                    textColor = 'rgb(34, 139, 34)';
                } else if (categoryName === '医疗险') {
                    bgColor = 'rgb(255, 243, 205)';
                    textColor = 'rgb(255, 165, 0)';
                } else if (categoryName === '重疾险') {
                    bgColor = 'rgb(255, 228, 196)';
                    textColor = 'rgb(210, 105, 30)';
                } else if (categoryName === '寿险') {
                    bgColor = 'rgb(230, 230, 250)';
                    textColor = 'rgb(106, 90, 205)';
                } else {
                    bgColor = category.bgColor || category.color || getCategoryColor(categoryName);
                    textColor = category.textColor || 'white';
                }
                return {
                    name: categoryName,
                    color: textColor,
                    bgColor: bgColor,
                    textColor: textColor
                };
            });
        }
    } else {
        insuranceCategories = [
            { name: '医保', color: 'rgb(0, 105, 92)', bgColor: 'rgb(224, 242, 241)', textColor: 'rgb(0, 105, 92)' },
            { name: '车险', color: 'rgb(44, 87, 176)', bgColor: 'rgb(227, 234, 245)', textColor: 'rgb(44, 87, 176)' },
            { name: '意外险', color: 'rgb(34, 139, 34)', bgColor: 'rgb(229, 246, 233)', textColor: 'rgb(34, 139, 34)' },
            { name: '医疗险', color: 'rgb(255, 165, 0)', bgColor: 'rgb(255, 243, 205)', textColor: 'rgb(255, 165, 0)' },
            { name: '重疾险', color: 'rgb(200, 30, 60)', bgColor: 'rgb(255, 235, 238)', textColor: 'rgb(200, 30, 60)' },
            { name: '寿险', color: 'rgb(106, 90, 205)', bgColor: 'rgb(230, 230, 250)', textColor: 'rgb(106, 90, 205)' }
        ];
        localStorage.setItem('insuranceCategories', JSON.stringify(insuranceCategories));
    }
    
    // 确保重疾险的配色正确（修复可能的缓存问题）
    const criticalDiseaseIndex = insuranceCategories.findIndex(cat => cat.name === '重疾险');
    if (criticalDiseaseIndex !== -1) {
        insuranceCategories[criticalDiseaseIndex] = {
            name: '重疾险',
            color: 'rgb(200, 30, 60)',
            bgColor: 'rgb(255, 235, 238)',
            textColor: 'rgb(200, 30, 60)'
        };
        localStorage.setItem('insuranceCategories', JSON.stringify(insuranceCategories));
    }
    
    // 负债分类
    const storedLiabilityCategories = localStorage.getItem('liabilityCategories');
    if (storedLiabilityCategories) {
        const parsed = JSON.parse(storedLiabilityCategories);
        if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === 'string') {
            // 转换为对象数组
            liabilityCategories = parsed.map(category => {
                let bgColor, textColor;
                // 设置默认颜色
                if (category === '长期负债') {
                    bgColor = 'rgb(224, 242, 241)';
                    textColor = 'rgb(0, 105, 92)';
                } else if (category === '中期负债') {
                    bgColor = 'rgb(227, 234, 245)';
                    textColor = 'rgb(44, 87, 176)';
                } else if (category === '短期负债') {
                    bgColor = 'rgb(229, 246, 233)';
                    textColor = 'rgb(34, 139, 34)';
                } else {
                    const color = getCategoryColor(category);
                    bgColor = color;
                    textColor = 'white';
                }
                return { name: category, color: textColor, bgColor: bgColor, textColor: textColor };
            });
            localStorage.setItem('liabilityCategories', JSON.stringify(liabilityCategories));
        } else {
            // 确保现有对象包含bgColor和textColor
            liabilityCategories = parsed.map(category => {
                let bgColor, textColor;
                const categoryName = category.name || category;
                // 设置默认颜色
                if (categoryName === '长期负债') {
                    bgColor = 'rgb(224, 242, 241)';
                    textColor = 'rgb(0, 105, 92)';
                } else if (categoryName === '中期负债') {
                    bgColor = 'rgb(227, 234, 245)';
                    textColor = 'rgb(44, 87, 176)';
                } else if (categoryName === '短期负债') {
                    bgColor = 'rgb(229, 246, 233)';
                    textColor = 'rgb(34, 139, 34)';
                } else {
                    bgColor = category.bgColor || category.color || getCategoryColor(categoryName);
                    textColor = category.textColor || 'white';
                }
                return {
                    name: categoryName,
                    color: textColor,
                    bgColor: bgColor,
                    textColor: textColor
                };
            });
        }
    } else {
        liabilityCategories = [
            { name: '长期负债', color: 'rgb(0, 105, 92)', bgColor: 'rgb(224, 242, 241)', textColor: 'rgb(0, 105, 92)' },
            { name: '中期负债', color: 'rgb(44, 87, 176)', bgColor: 'rgb(227, 234, 245)', textColor: 'rgb(44, 87, 176)' },
            { name: '短期负债', color: 'rgb(34, 139, 34)', bgColor: 'rgb(229, 246, 233)', textColor: 'rgb(34, 139, 34)' }
        ];
        localStorage.setItem('liabilityCategories', JSON.stringify(liabilityCategories));
    }
}

// 分类数据
let categories = [];
let fixedAssetCategories = [];
let incomeCategories = [];
let expenseCategories = [];
let todoCategories = [];
let liabilityCategories = [];
let assetTypes = [];

let financialAssetTarget = parseFloat(localStorage.getItem('financialAssetTarget')) || 0;
let fixedAssets = JSON.parse(localStorage.getItem('fixedAssets')) || [];
let disposedFixedAssets = JSON.parse(localStorage.getItem('disposedFixedAssets')) || [];
let incomeExpenses = JSON.parse(localStorage.getItem('incomeExpenses')) || [];
let headerConfig = JSON.parse(localStorage.getItem('headerConfig')) || {
    title: '家庭资产管理',
    subtitle: '记录和管理家庭资产情况'
};
let assetTrendChart = null;
let incomeChart = null;
let expenseChart = null;
let allYearsChart = null;
let yearlyIncomeChart = null;
let yearlyExpenseChart = null;
let currentEditAssetId = null;
let currentEditFixedAssetId = null;
let currentEditDisposedFixedAssetId = null;
let currentYear = new Date().getFullYear();

// 代办事项数据
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentEditTodoId = null;

// 保险数据存储
let insurances = JSON.parse(localStorage.getItem('insurances')) || [];
// 初始化家庭成员（包含配色信息）
let familyMembers = JSON.parse(localStorage.getItem('familyMembers'));
if (!familyMembers || !Array.isArray(familyMembers) || familyMembers.length === 0 || typeof familyMembers[0] === 'string') {
    // 如果没有存储的家庭成员，或者是旧的字符串数组格式，使用新的对象数组格式
    familyMembers = [
        { name: '本人', bgColor: 'rgb(240, 240, 240)', textColor: 'rgb(50, 50, 50)' },
        { name: '配偶', bgColor: 'rgb(255, 235, 238)', textColor: 'rgb(200, 30, 60)' },
        { name: '女儿', bgColor: 'rgb(232, 245, 233)', textColor: 'rgb(40, 140, 40)' },
        { name: '爸爸', bgColor: 'rgb(227, 234, 245)', textColor: 'rgb(44, 87, 176)' }, // 车险配色
        { name: '妈妈', bgColor: 'rgb(255, 243, 205)', textColor: 'rgb(255, 165, 0)' }, // 医疗险配色
        { name: '公公', bgColor: 'rgb(230, 230, 250)', textColor: 'rgb(106, 90, 205)' }, // 寿险配色
        { name: '婆婆', bgColor: 'rgb(224, 242, 241)', textColor: 'rgb(0, 105, 92)' }  // 医保配色
    ];
    localStorage.setItem('familyMembers', JSON.stringify(familyMembers));
}
let currentEditInsuranceId = null;
let insuranceSortField = 'insured'; // 默认按被保险人排序
let insuranceSortDirection = 'asc'; // 默认升序

// 负债数据存储
let liabilities = JSON.parse(localStorage.getItem('liabilities')) || [];
let currentEditLiabilityId = null;

// 更新所有现有资产为金融资产
function updateAllAssetsToFinancial() {
    // 检查是否已经更新过
    const updated = localStorage.getItem('assetsUpdatedToFinancial');
    if (!updated) {
        // 更新所有资产的类型为金融资产
        assets = assets.map(asset => {
            if (asset.type === 'asset') {
                return {
                    ...asset,
                    type: 'financialAsset',
                    updatedAt: new Date().toISOString()
                };
            }
            return asset;
        });
        // 保存更新后的数据
        saveAssets();
        // 标记为已更新
        localStorage.setItem('assetsUpdatedToFinancial', 'true');
        console.log('已将所有资产更新为金融资产');
    }
}

// 自动配色函数
function getCategoryColor(category) {
    // 确保category是字符串
    let categoryName = 'undefined';
    if (typeof category === 'string') {
        categoryName = category;
    } else if (typeof category === 'object' && category !== null) {
        categoryName = category.name || 'undefined';
    }
    
    // 定义四个色系的基础颜色
    const colorSystems = {
        money: { // 金钱/银行/流动类
            keywords: ['存款', '智能', '现金', '活期', '理财', '银行', '流动'],
            bgBase: [224, 242, 241], // 浅青绿
            textBase: [0, 105, 92]     // 深青绿
        },
        property: { // 房产/实物/稳固类
            keywords: ['房', '车位', '宅', '土地', '车', '黄金', '实物', '稳固'],
            bgBase: [227, 234, 245], // 浅紫
            textBase: [44, 87, 176]     // 深紫
        },
        debt: { // 债务/风险/支出类
            keywords: ['负债', '贷款', '借款', '亏损', '风险', '支出'],
            bgBase: [255, 228, 225], // 浅红
            textBase: [198, 40, 40]     // 深红
        },
        security: { // 保障/安全/收入类
            keywords: ['保险', '医保', '工资', '赞助', '安全', '应收', '保障'],
            bgBase: [224, 242, 254], // 浅蓝
            textBase: [25, 118, 210]     // 深蓝
        }
    };

    // 确定分类所属的色系
    let selectedSystem = colorSystems.security; // 默认使用安全色系
    for (const [systemName, system] of Object.entries(colorSystems)) {
        if (system.keywords.some(keyword => categoryName.includes(keyword))) {
            selectedSystem = system;
            break;
        }
    }

    // 生成细微差别的颜色
    // 使用分类名称的哈希值来微调颜色
    let hash = 0;
    for (let i = 0; i < categoryName.length; i++) {
        hash = categoryName.charCodeAt(i) + ((hash << 5) - hash);
    }

    // 微调背景色和文本色
    const bgVariation = (hash % 10) - 5; // -5 到 4
    const textVariation = (hash % 5) - 2; // -2 到 2

    const bgColor = `rgb(${Math.min(255, selectedSystem.bgBase[0] + bgVariation)}, ${Math.min(255, selectedSystem.bgBase[1] + bgVariation)}, ${Math.min(255, selectedSystem.bgBase[2] + bgVariation)})`;
    const textColor = `rgb(${Math.max(0, selectedSystem.textBase[0] + textVariation)}, ${Math.max(0, selectedSystem.textBase[1] + textVariation)}, ${Math.max(0, selectedSystem.textBase[2] + textVariation)})`;

    return { bgColor, textColor };
}

// 调整颜色亮度
function adjustColorBrightness(color, amount) {
    let r = parseInt(color.slice(1, 3), 16);
    let g = parseInt(color.slice(3, 5), 16);
    let b = parseInt(color.slice(5, 7), 16);

    r = Math.min(255, Math.max(0, r + amount));
    g = Math.min(255, Math.max(0, g + amount));
    b = Math.min(255, Math.max(0, b + amount));

    r = r.toString(16).padStart(2, '0');
    g = g.toString(16).padStart(2, '0');
    b = b.toString(16).padStart(2, '0');

    return '#' + r + g + b;
}

// 初始化页面
function init() {
    console.log('开始初始化页面');
    // 初始化分类数据
    initCategoryData();
    console.log('分类数据初始化完成');
    setupEventListeners();
    console.log('事件监听器设置完成');
    setupPageNavigation();
    console.log('页面导航设置完成');
    initHeader();
    initYearSelector();
    renderCategories();
    renderAssetTypes();
    renderFixedAssetCategories();
    renderIncomeCategories();
    renderExpenseCategories();
    // 更新所有现有资产为金融资产
    updateAllAssetsToFinancial();
    updateAssetYearSelector();
    renderAssetsTable();
    renderFixedAssetsTable();
    renderDisposedFixedAssetsTable();
    renderIncomeExpenseTable();
    updateAssetOverview();
    updateIncomeExpenseOverview();
    updateFixedAssetStats();
    initAssetTrendChart();
    initIncomeExpenseCharts();
    initAllYearsChart();
    initYearlyIncomeChart();
    initYearlyExpenseChart();
    initDeposit12MonthsChart();
    initDepositYearsChart();
    updateDepositCategorySelect();
    renderDepositTable();
    updateDepositStats();
    updateDepositCharts();
    initInvestmentTrendChart();
    updateInvestmentCategorySelect();
    initTodoModule();
    renderInvestmentTable();
    updateInvestmentTrendChart();
    updateInvestmentYearSelector();
    updateInvestmentSummary();
    // 初始化保险模块
    initInsuranceModule();
    // 渲染保险概览图
    renderInsuranceOverview();
    // 初始化负债管理模块
    initLiabilitiesModule();
    // 初始化资产年月选择器
    initAssetYearMonthSelector();
    // 同步保单到期到代办事项
    syncInsuranceTodos();
    // 同步存款到期到代办事项
    syncDepositTodos();
    // 设置侧边栏切换功能
    setupSidebarToggle();
    console.log('页面初始化完成');
}

// 设置侧边栏切换功能
function setupSidebarToggle() {
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
        });
    }
}

// 设置事件监听器
function setupEventListeners() {
    // 添加资产按钮点击事件
    document.getElementById('addAssetBtn').addEventListener('click', function() {
        document.getElementById('assetFormContainer').style.display = 'block';
    });
    
    // 资产年月选择器事件
    document.getElementById('assetYearMonthFilter').addEventListener('change', function() {
        renderAssetsTable();
    });
    
    // 设置净金融资产目标按钮点击事件
    document.getElementById('setTargetBtn').addEventListener('click', function() {
        const targetInput = document.getElementById('targetInput');
        const targetStr = targetInput.value;
        if (targetStr) {
            const target = parseFloat(targetStr);
            if (!isNaN(target) && target >= 0) {
                // 将万元转换为元
                saveFinancialAssetTarget(target * 10000);
                updateFinancialAssetTarget();
                alert('目标设置成功！');
            } else {
                alert('请输入有效的目标金额！');
            }
        } else {
            alert('请输入目标金额！');
        }
    });

    // 取消按钮点击事件
    document.getElementById('cancelFormBtn').addEventListener('click', function() {
        document.getElementById('assetFormContainer').style.display = 'none';
        resetForm();
    });

    // 资产表单提交事件
    document.getElementById('assetForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addAsset();
    });

    // 管理分类按钮点击事件
    document.getElementById('manageCategoriesBtn').addEventListener('click', function() {
        document.getElementById('categoriesModal').style.display = 'block';
        renderCategoriesList();
    });

    // 关闭分类模态框按钮点击事件
    document.getElementById('closeCategoriesModal').addEventListener('click', function() {
        document.getElementById('categoriesModal').style.display = 'none';
    });

    // 管理资产类型按钮点击事件
    document.getElementById('manageAssetTypesBtn').addEventListener('click', function() {
        document.getElementById('assetTypesModal').style.display = 'block';
        renderAssetTypesList();
    });

    // 关闭资产类型模态框按钮点击事件
    document.getElementById('closeAssetTypesModal').addEventListener('click', function() {
        document.getElementById('assetTypesModal').style.display = 'none';
    });

    // 添加分类按钮点击事件
    document.getElementById('addCategoryBtn').addEventListener('click', function() {
        addCategory();
    });

    // Excel导入按钮点击事件
    document.getElementById('importExcelBtn').addEventListener('click', function() {
        const importType = prompt('请选择导入方式:\n1. 覆盖原有数据\n2. 追加数据\n\n输入数字 1 或 2');
        if (!importType || (importType !== '1' && importType !== '2')) {
            return;
        }
        
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.xlsx, .xls';
        input.onchange = function(e) {
            importExcel(e.target.files[0], importType);
        };
        input.click();
    });

    // 下载模板按钮点击事件
    document.getElementById('downloadTemplateBtn').addEventListener('click', function() {
        downloadExcelTemplate();
    });

    // 导出数据按钮点击事件
    document.getElementById('exportExcelBtn').addEventListener('click', function() {
        exportAssetsData();
    });

    // 固定资产相关事件
    document.getElementById('addFixedAssetBtn').addEventListener('click', function() {
        document.getElementById('fixedAssetFormContainer').style.display = 'block';
    });

    document.getElementById('cancelFixedAssetFormBtn').addEventListener('click', function() {
        document.getElementById('fixedAssetFormContainer').style.display = 'none';
        document.getElementById('fixedAssetForm').reset();
    });

    document.getElementById('fixedAssetForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addFixedAsset();
    });

    document.getElementById('exportFixedAssetsBtn').addEventListener('click', function() {
        exportFixedAssetsData();
    });

    document.getElementById('exportFixedAssetsDetailsBtn').addEventListener('click', function() {
        exportFixedAssetsDetails();
    });

    // 收支分析相关事件
    document.getElementById('addIncomeBtn').addEventListener('click', function() {
        document.getElementById('incomeFormContainer').style.display = 'block';
        document.getElementById('expenseFormContainer').style.display = 'none';
    });

    document.getElementById('addExpenseBtn').addEventListener('click', function() {
        document.getElementById('expenseFormContainer').style.display = 'block';
        document.getElementById('incomeFormContainer').style.display = 'none';
    });

    document.getElementById('cancelIncomeFormBtn').addEventListener('click', function() {
        document.getElementById('incomeFormContainer').style.display = 'none';
        document.getElementById('incomeForm').reset();
    });

    document.getElementById('cancelExpenseFormBtn').addEventListener('click', function() {
        document.getElementById('expenseFormContainer').style.display = 'none';
        document.getElementById('expenseForm').reset();
    });

    document.getElementById('incomeForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addIncome();
    });

    document.getElementById('expenseForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addExpense();
    });

    document.getElementById('exportIncomeExpenseBtn').addEventListener('click', function() {
        exportIncomeExpenseData();
    });

    // 图表类型切换事件
    document.querySelectorAll('input[name="chartType"]').forEach(radio => {
        radio.addEventListener('change', function() {
            updateAssetTrendChart();
        });
    });

    // 备份和恢复按钮点击事件
    document.getElementById('backupBtn').addEventListener('click', function() {
        backupData();
    });

    document.getElementById('restoreBtn').addEventListener('click', function() {
        document.getElementById('backupFile').click();
    });

    document.getElementById('backupFile').addEventListener('change', function(e) {
        restoreData(e.target.files[0]);
    });

    // 固定资产相关事件
    document.getElementById('importFixedAssetsBtn').addEventListener('click', function() {
        const importType = prompt('请选择导入方式:\n1. 覆盖原有数据\n2. 追加数据\n\n输入数字 1 或 2');
        if (!importType || (importType !== '1' && importType !== '2')) {
            return;
        }
        
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.xlsx, .xls';
        input.onchange = function(e) {
            importFixedAssets(e.target.files[0], importType);
        };
        input.click();
    });

    document.getElementById('downloadFixedAssetsTemplateBtn').addEventListener('click', function(e) {
        e.stopPropagation();
        downloadFixedAssetsTemplate();
    });



    document.getElementById('manageFixedAssetCategoriesBtn').addEventListener('click', function() {
        document.getElementById('fixedAssetCategoriesModal').style.display = 'block';
        renderFixedAssetCategoriesList();
    });

    document.getElementById('closeFixedAssetCategoriesModal').addEventListener('click', function() {
        document.getElementById('fixedAssetCategoriesModal').style.display = 'none';
    });

    document.getElementById('addFixedAssetCategoryBtn').addEventListener('click', function() {
        addFixedAssetCategory();
    });

    document.getElementById('cancelDisposeFixedAssetFormBtn').addEventListener('click', function() {
        document.getElementById('disposeFixedAssetFormContainer').style.display = 'none';
        document.getElementById('disposeFixedAssetForm').reset();
    });

    document.getElementById('disposeFixedAssetForm').addEventListener('submit', function(e) {
        e.preventDefault();
        disposeFixedAsset();
    });

    // 已处置固定资产编辑表单事件
    document.getElementById('cancelEditDisposedFixedAssetFormBtn').addEventListener('click', function() {
        document.getElementById('editDisposedFixedAssetFormContainer').style.display = 'none';
        document.getElementById('editDisposedFixedAssetForm').reset();
    });

    document.getElementById('editDisposedFixedAssetForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveEditDisposedFixedAsset();
    });

    // 收支分类管理事件
    document.getElementById('manageIncomeCategoriesBtn').addEventListener('click', function() {
        document.getElementById('incomeCategoriesModal').style.display = 'block';
        renderIncomeCategoriesList();
    });

    document.getElementById('closeIncomeCategoriesModal').addEventListener('click', function() {
        document.getElementById('incomeCategoriesModal').style.display = 'none';
    });

    document.getElementById('addIncomeCategoryBtn').addEventListener('click', function() {
        addIncomeCategory();
    });

    document.getElementById('manageExpenseCategoriesBtn').addEventListener('click', function() {
        document.getElementById('expenseCategoriesModal').style.display = 'block';
        renderExpenseCategoriesList();
    });

    document.getElementById('closeExpenseCategoriesModal').addEventListener('click', function() {
        document.getElementById('expenseCategoriesModal').style.display = 'none';
    });

    document.getElementById('addExpenseCategoryBtn').addEventListener('click', function() {
        addExpenseCategory();
    });

    // 年份选择器事件
    document.getElementById('yearSelect').addEventListener('change', function() {
        currentYear = this.value === 'all' ? 'all' : parseInt(this.value);
        window.currentYear = currentYear;
        renderIncomeExpenseTable();
        updateIncomeExpenseOverview();
        updateIncomeExpenseCharts();
    });

    // 收支Excel导入导出事件
    document.getElementById('importIncomeExpenseBtn').addEventListener('click', function() {
        const importType = prompt('请选择导入方式:\n1. 覆盖原有数据\n2. 追加数据\n\n输入数字 1 或 2');
        if (!importType || (importType !== '1' && importType !== '2')) {
            return;
        }
        
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.xlsx, .xls';
        input.onchange = function(e) {
            importIncomeExpenseExcel(e.target.files[0], importType);
        };
        input.click();
    });

    document.getElementById('downloadIncomeExpenseTemplateBtn').addEventListener('click', function() {
        downloadIncomeExpenseTemplate();
    });

    // 点击模态框外部关闭模态框
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('categoriesModal');
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // 标题和副标题编辑后自动保存
    document.getElementById('headerTitle').addEventListener('blur', function() {
        saveHeader();
    });

    document.getElementById('headerSubtitle').addEventListener('blur', function() {
        saveHeader();
    });
}

// 设置页面导航
function setupPageNavigation() {
    console.log('开始设置页面导航');
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');

    console.log('导航链接数量:', navLinks.length);
    console.log('页面数量:', pages.length);

    // 打印所有导航链接的href
    navLinks.forEach((link, index) => {
        const href = link.getAttribute('href');
        console.log(`导航链接 ${index + 1}:`, href);
    });

    // 打印所有页面的ID
    pages.forEach((page, index) => {
        console.log(`页面 ${index + 1}:`, page.id);
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            console.log('导航链接被点击:', this.getAttribute('href'));
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            console.log('目标ID:', targetId);
            
            // 更新导航链接状态
            console.log('更新导航链接状态');
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');
            
            // 更新页面状态
            console.log('更新页面状态');
            pages.forEach(page => page.classList.remove('active'));
            const targetPage = document.getElementById(`${targetId}-page`);
            if (targetPage) {
                console.log('找到页面:', targetPage.id);
                targetPage.classList.add('active');
                console.log('页面激活状态:', targetPage.classList.contains('active'));
                
                // 当切换到收支分析页面时，更新数据
                if (targetId === 'income') {
                    console.log('切换到收支分析页面，更新数据');
                    // 更新window.currentYear为年份选择器的当前值
                    const yearSelect = document.getElementById('yearSelect');
                    if (yearSelect) {
                        window.currentYear = yearSelect.value;
                        console.log('更新currentYear为:', window.currentYear);
                    }
                    updateIncomeExpenseOverview();
                    updateIncomeExpenseCharts();
                    initAllYearsChart();
                    initYearlyIncomeChart();
                    initYearlyExpenseChart();
                    renderIncomeExpenseTable();
                } else if (targetId === 'manual') {
                    console.log('切换到使用说明页面');
                    // 不需要更新数据，只需要显示页面
                }
            } else {
                console.error('未找到页面:', `${targetId}-page`);
            }
        });
    });
    console.log('页面导航设置完成');
}

// 渲染分类选项
function renderCategories() {
    const categorySelect = document.getElementById('assetCategory');
    categorySelect.innerHTML = '';

    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.name;
        option.textContent = category.name;
        categorySelect.appendChild(option);
    });
}

// 渲染资产类型选择框
function renderAssetTypes() {
    const typeSelect = document.getElementById('assetType');
    typeSelect.innerHTML = '';

    assetTypes.forEach(type => {
        const option = document.createElement('option');
        option.value = type.value;
        option.textContent = type.name;
        typeSelect.appendChild(option);
    });
}

// 渲染分类列表
function renderCategoriesList() {
    const categoriesList = document.getElementById('categoriesList');
    categoriesList.innerHTML = '';

    categories.forEach((category, index) => {
        let bgColor, textColor, categoryName;
        
        if (typeof category === 'string') {
            categoryName = category;
            const colors = getCategoryColor(categoryName);
            bgColor = colors.bgColor;
            textColor = colors.textColor;
        } else {
            categoryName = category.name || 'undefined';
            bgColor = category.bgColor || category.color || '#3498db';
            textColor = category.textColor || 'white';
        }
        
        const categoryItem = document.createElement('div');
        categoryItem.className = 'category-item';
        categoryItem.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="background-color: ${bgColor}; color: ${textColor}; padding: 4px 12px; border-radius: 12px;">${categoryName}</span>
                <input type="color" value="${bgColor}" onchange="updateCategoryColor(${index}, this.value, 'bgColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
                <input type="color" value="${textColor}" onchange="updateCategoryColor(${index}, this.value, 'textColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
            </div>
            <button class="delete-category" onclick="deleteCategory(${index})">删除</button>
        `;
        categoriesList.appendChild(categoryItem);
    });
}

// 添加分类
function addCategory() {
    const newCategory = document.getElementById('newCategory').value.trim();
    if (newCategory && !categories.some(cat => cat.name === newCategory)) {
        // 使用自动配色函数
        const colors = getCategoryColor(newCategory);
        categories.push({ name: newCategory, color: colors.textColor, bgColor: colors.bgColor, textColor: colors.textColor });
        saveCategories();
        renderCategories();
        renderCategoriesList();
        document.getElementById('newCategory').value = '';
    }
}

// 删除分类
function deleteCategory(index) {
    categories.splice(index, 1);
    saveCategories();
    renderCategories();
    renderCategoriesList();
    renderAssetsTable();
}

// 更新分类颜色
function updateCategoryColor(index, color, colorType) {
    if (typeof categories[index] === 'string') {
        // 转换旧格式为新格式
        const categoryName = categories[index];
        const colors = getCategoryColor(categoryName);
        categories[index] = { name: categoryName, color: colors.textColor, bgColor: colors.bgColor, textColor: colors.textColor };
    }
    
    if (colorType === 'bgColor') {
        categories[index].bgColor = color;
        categories[index].color = color; // 保持向后兼容
    } else if (colorType === 'textColor') {
        categories[index].textColor = color;
    } else {
        categories[index].color = color;
        categories[index].bgColor = color; // 保持向后兼容
    }
    saveCategories();
    renderCategoriesList();
    renderAssetsTable();
}

// 保存分类到本地存储
function saveCategories() {
    localStorage.setItem('categories', JSON.stringify(categories));
}

// 渲染资产类型列表
function renderAssetTypesList() {
    const assetTypesList = document.getElementById('assetTypesList');
    assetTypesList.innerHTML = '';

    assetTypes.forEach((type, index) => {
        const bgColor = type.bgColor || type.color || '#3498db';
        const textColor = type.textColor || 'white';
        
        const typeItem = document.createElement('div');
        typeItem.className = 'category-item';
        typeItem.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="background-color: ${bgColor}; color: ${textColor}; padding: 4px 12px; border-radius: 12px;">${type.name}</span>
                <input type="color" value="${bgColor}" onchange="updateAssetTypeColor(${index}, this.value, 'bgColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
                <input type="color" value="${textColor}" onchange="updateAssetTypeColor(${index}, this.value, 'textColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
            </div>
            <button class="delete-category" onclick="deleteAssetType(${index})">删除</button>
        `;
        assetTypesList.appendChild(typeItem);
    });
}

// 添加资产类型
function addAssetType() {
    const newTypeName = document.getElementById('newAssetTypeName').value.trim();
    if (newTypeName && !assetTypes.some(type => type.name === newTypeName)) {
        // 使用自动配色函数
        const colors = getCategoryColor(newTypeName);
        assetTypes.push({ name: newTypeName, value: newTypeName.toLowerCase().replace(/\s+/g, ''), color: colors.textColor, bgColor: colors.bgColor, textColor: colors.textColor });
        saveAssetTypes();
        renderAssetTypes();
        renderAssetTypesList();
        document.getElementById('newAssetTypeName').value = '';
    }
}

// 删除资产类型
function deleteAssetType(index) {
    assetTypes.splice(index, 1);
    saveAssetTypes();
    renderAssetTypes();
    renderAssetTypesList();
    renderAssetsTable();
}

// 更新资产类型颜色
function updateAssetTypeColor(index, color, colorType) {
    if (colorType === 'bgColor') {
        assetTypes[index].bgColor = color;
        assetTypes[index].color = color; // 保持向后兼容
    } else if (colorType === 'textColor') {
        assetTypes[index].textColor = color;
    } else {
        assetTypes[index].color = color;
        assetTypes[index].bgColor = color; // 保持向后兼容
    }
    saveAssetTypes();
    renderAssetTypesList();
    renderAssetsTable();
}

// 保存资产类型到本地存储
function saveAssetTypes() {
    localStorage.setItem('assetTypes', JSON.stringify(assetTypes));
}

// 添加资产
function addAsset() {
    const platformName = document.getElementById('platformName').value;
    const productName = document.getElementById('productName').value;
    const productShortName = document.getElementById('productShortName').value;
    const amount = parseFloat(document.getElementById('assetAmount').value) || 0;
    const category = document.getElementById('assetCategory').value || '其他';
    const date = document.getElementById('assetDate').value || new Date().toISOString().split('T')[0];
    const type = document.getElementById('assetType').value || 'financialAsset';
    const description = document.getElementById('assetDescription').value;

    if (currentEditAssetId) {
        // 编辑现有资产
        const assetIndex = assets.findIndex(asset => asset.id === currentEditAssetId);
        if (assetIndex !== -1) {
            assets[assetIndex] = {
                ...assets[assetIndex],
                platformName,
                productName,
                productShortName,
                amount,
                category,
                date,
                type,
                description,
                updatedAt: new Date().toISOString()
            };
        }
        currentEditAssetId = null;
    } else {
        // 添加新资产
        const asset = {
            id: Date.now(),
            platformName,
            productName,
            productShortName,
            amount,
            category,
            date,
            type,
            description,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        assets.push(asset);
    }

    saveAssets();
    updateAssetYearSelector();
    renderAssetsTable();
    updateAssetOverview();
    updateAssetTrendChart();
    resetForm();
    document.getElementById('assetFormContainer').style.display = 'none';
}

// 重置表单
function resetForm() {
    document.getElementById('assetForm').reset();
}

// 保存资产数据到本地存储
function saveAssets() {
    localStorage.setItem('assets', JSON.stringify(assets));
}

// 保存净金融资产目标到本地存储
function saveFinancialAssetTarget(target) {
    financialAssetTarget = target;
    localStorage.setItem('financialAssetTarget', target);
}

// 更新净金融资产目标和达成率
function updateFinancialAssetTarget() {
    // 更新目标输入框的值（用万元显示）
    document.getElementById('targetInput').value = (financialAssetTarget / 10000).toFixed(1);
    
    // 计算净金融资产（使用最新时点的数据）
    const allAssets = assets;
    let netFinancialAssets = 0;
    
    if (allAssets.length > 0) {
        // 找到所有资产中的最新日期
        const latestDate = allAssets.reduce((latest, asset) => 
            asset.date > latest.date ? asset : latest
        ).date;
        
        // 筛选最新日期的资产
        const latestAssets = allAssets.filter(asset => asset.date === latestDate);
        
        // 计算最新日期的金融资产
        const financialAssets = latestAssets.filter(asset => 
            asset.type === 'financialAsset'
        ).reduce((sum, asset) => sum + asset.amount, 0);
        
        // 计算最新日期的负债
        const liabilities = latestAssets.filter(asset => 
            asset.type === 'liability' || asset.type === 'longTermLiability'
        ).reduce((sum, asset) => sum + asset.amount, 0);
        
        // 净金融资产 = 金融资产 + 负债（因为负债是负数）
        netFinancialAssets = financialAssets + liabilities;
    }
    
    // 计算达成率
    let achievementRate = 0;
    if (financialAssetTarget > 0) {
        achievementRate = (netFinancialAssets / financialAssetTarget) * 100;
    }
    
    // 更新进度条
    const progressBar = document.getElementById('progressBar');
    progressBar.style.width = `${Math.min(achievementRate, 100)}%`;
    
    // 更新达成率显示
    document.getElementById('progressPercentage').textContent = `${achievementRate.toFixed(1)}%`;
    
    // 更新当前值显示
    document.getElementById('currentValue').textContent = (netFinancialAssets / 10000).toFixed(1) + '万';
}

// 更新资产明细年份选择器
function updateAssetYearSelector() {
    const yearMonthSelector = document.getElementById('assetYearMonthFilter');
    if (!yearMonthSelector) return;
    
    // 清空现有选项
    yearMonthSelector.innerHTML = '';
    
    // 添加"所有年月"选项
    const allOption = document.createElement('option');
    allOption.value = 'all';
    allOption.textContent = '所有年月';
    allOption.selected = true;
    yearMonthSelector.appendChild(allOption);
    
    // 收集所有资产的年月
    const yearMonths = new Set();
    assets.forEach(asset => {
        const assetDate = new Date(asset.date);
        const year = assetDate.getFullYear();
        const month = (assetDate.getMonth() + 1).toString().padStart(2, '0');
        const yearMonth = `${year}-${month}`;
        yearMonths.add(yearMonth);
    });
    
    // 转换为数组并排序（降序）
    const sortedYearMonths = Array.from(yearMonths).sort().reverse();
    
    // 生成有数据的年月选项
    sortedYearMonths.forEach(yearMonth => {
        const option = document.createElement('option');
        option.value = yearMonth;
        option.textContent = yearMonth;
        yearMonthSelector.appendChild(option);
    });
}

// 渲染资产表格
function renderAssetsTable() {
    const assetTableBody = document.getElementById('assetTableBody');
    assetTableBody.innerHTML = '';

    // 获取选中的年月
    const selectedYearMonth = document.getElementById('assetYearMonthFilter').value;
    
    // 筛选数据
    let filteredAssets = assets;
    if (selectedYearMonth !== 'all') {
        const [year, month] = selectedYearMonth.split('-');
        filteredAssets = assets.filter(asset => {
            const assetDate = new Date(asset.date);
            return assetDate.getFullYear().toString() === year && 
                   (assetDate.getMonth() + 1).toString().padStart(2, '0') === month;
        });
    }

    if (filteredAssets.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = `<td colspan="10" style="text-align: center;">暂无资产数据</td>`;
        assetTableBody.appendChild(row);
        return;
    }

    filteredAssets.forEach(asset => {
        const updatedDate = new Date(asset.updatedAt);
        const updatedYearMonth = `${updatedDate.getFullYear()}-${(updatedDate.getMonth() + 1).toString().padStart(2, '0')}`;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${asset.platformName}</td>
            <td>${asset.productName}</td>
            <td>${asset.productShortName || '-'}</td>
            <td>¥${asset.amount.toFixed(2)}</td>
            <td><span class="category-tag ${asset.category}">${asset.category}</span></td>
            <td>${asset.date}</td>
            <td>
                ${(() => {
                    const typeObj = assetTypes.find(t => t.value === asset.type);
                    if (typeObj) {
                        const bgColor = typeObj.bgColor || typeObj.color || '#3498db';
                        const textColor = typeObj.textColor || 'white';
                        return `<span class="category-tag" style="background-color: ${bgColor}; color: ${textColor};">${typeObj.name}</span>`;
                    } else {
                        // 对于未找到的类型，使用默认颜色
                        let bgColor, textColor;
                        if (asset.type === 'financialAsset') {
                            bgColor = 'rgb(224, 242, 241)';
                            textColor = 'rgb(0, 105, 92)';
                        } else if (asset.type === 'fixedAsset') {
                            bgColor = 'rgb(227, 234, 245)';
                            textColor = 'rgb(44, 87, 176)';
                        } else if (asset.type === 'receivable') {
                            bgColor = 'rgb(255, 243, 205)';
                            textColor = 'rgb(255, 165, 0)';
                        } else if (asset.type === 'liability' || asset.type === 'longTermLiability') {
                            bgColor = 'rgb(255, 228, 225)';
                            textColor = 'rgb(255, 87, 34)';
                        } else {
                            bgColor = '#3498db';
                            textColor = 'white';
                        }
                        return `<span class="category-tag" style="background-color: ${bgColor}; color: ${textColor};">${asset.type === 'financialAsset' ? '金融资产' : asset.type === 'fixedAsset' ? '固定资产' : asset.type === 'receivable' ? '应收款' : (asset.type === 'liability' || asset.type === 'longTermLiability') ? '负债' : asset.type === 'asset' ? '资产' : '负债'}</span>`;
                    }
                })()}
            </td>
            <td>${asset.description || '-'}</td>
            <td>${updatedYearMonth}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn" onclick="editAsset(${asset.id})">✏️</button>
                    <button class="action-btn" onclick="deleteAsset(${asset.id})">🗑️</button>
                </div>
            </td>
        `;
        assetTableBody.appendChild(row);
    });
}

// 删除资产
function deleteAsset(id) {
    assets = assets.filter(asset => asset.id !== id);
    saveAssets();
    renderAssetsTable();
    updateAssetOverview();
    updateAssetTrendChart();
}

// 更新资产概览
function updateAssetOverview() {
    // 获取所有资产的最新时点日期
    const allAssets = assets;
    if (allAssets.length === 0) {
        document.getElementById('financialAssets').textContent = `¥0.0万`;
        document.getElementById('liabilities').textContent = `¥0.0万`;
        document.getElementById('fixedAssets').textContent = `¥0.0万`;
        document.getElementById('targetAchievement').textContent = `0%`;
        document.getElementById('assetOverviewDate').textContent = '';
        
        // 更新净金融资产目标和达成率
        updateFinancialAssetTarget();
        
        // 更新分类金额
        updateCategoryAmounts();
        return;
    }
    
    // 找到所有资产中的最新日期
    const latestDate = allAssets.reduce((latest, asset) => 
        asset.date > latest.date ? asset : latest
    ).date;
    
    // 筛选最新日期的资产
    const latestAssets = allAssets.filter(asset => asset.date === latestDate);
    
    // 计算最新日期的金融资产
    const financialAssets = latestAssets.filter(asset => 
        asset.type === 'financialAsset'
    ).reduce((sum, asset) => sum + asset.amount, 0);
    
    // 计算最新日期的负债
    const liabilities = latestAssets.filter(asset => 
        asset.type === 'liability' || asset.type === 'longTermLiability'
    ).reduce((sum, asset) => sum + asset.amount, 0);
    
    // 计算最新日期的固定资产
    const fixedAssets = latestAssets.filter(asset => 
        asset.type === 'fixedAsset'
    ).reduce((sum, asset) => sum + asset.amount, 0);
    
    // 计算净金融资产（金融资产 + 负债，因为负债是负数）
    const netFinancialAssets = financialAssets + liabilities;
    
    // 计算目标达成率
    let targetAchievement = 0;
    if (financialAssetTarget > 0) {
        targetAchievement = (netFinancialAssets / financialAssetTarget) * 100;
    }

    // 在资产概览模块的上面显示资产时点
    document.getElementById('assetOverviewDate').textContent = `资产时点: ${latestDate}`;

    // 显示各项资产数据
    document.getElementById('financialAssets').textContent = `¥${(financialAssets / 10000).toFixed(1)}万`;
    document.getElementById('liabilities').textContent = `¥${(liabilities / 10000).toFixed(1)}万`;
    document.getElementById('fixedAssets').textContent = `¥${(fixedAssets / 10000).toFixed(1)}万`;
    document.getElementById('targetAchievement').textContent = `${targetAchievement.toFixed(1)}%`;
    
    // 更新净金融资产目标和达成率
    updateFinancialAssetTarget();
    
    // 更新分类金额（使用最新时点的数据）
    updateCategoryAmounts(latestDate);
}

// 更新分类金额
function updateCategoryAmounts(date) {
    const categoryAmountsList = document.getElementById('categoryAmountsList');
    categoryAmountsList.innerHTML = '';

    // 按分类分组金融资产数据（使用指定日期的数据）
    const assetsByCategory = {};
    let totalFinancialAssets = 0;
    
    assets.forEach(asset => {
        if (asset.type === 'financialAsset' && (date ? asset.date === date : true)) {
            if (!assetsByCategory[asset.category]) {
                assetsByCategory[asset.category] = [];
            }
            assetsByCategory[asset.category].push(asset);
            totalFinancialAssets += asset.amount;
        }
    });

    // 计算每个分类的总金额
    const categoryTotals = {};
    Object.entries(assetsByCategory).forEach(([category, categoryAssets]) => {
        categoryTotals[category] = categoryAssets.reduce((sum, asset) => sum + asset.amount, 0);
    });

    // 按分类总金额排序
    const sortedCategories = Object.entries(assetsByCategory)
        .sort(([catA], [catB]) => categoryTotals[catB] - categoryTotals[catA]);

    // 渲染每个分类
    sortedCategories.forEach(([category, categoryAssets]) => {
        // 计算分类总金额和占比
        const categoryTotal = categoryTotals[category];
        const categoryPercentage = totalFinancialAssets > 0 ? (categoryTotal / totalFinancialAssets) * 100 : 0;
        
        // 按产品简称分组并合并金额
        const assetsByProduct = {};
        categoryAssets.forEach(asset => {
            const productName = asset.productShortName || asset.productName || '未命名';
            if (!assetsByProduct[productName]) {
                assetsByProduct[productName] = 0;
            }
            assetsByProduct[productName] += asset.amount;
        });
        
        // 转换为数组并按金额排序
        const sortedProducts = Object.entries(assetsByProduct)
            .map(([productName, amount]) => ({ productName, amount }))
            .sort((a, b) => b.amount - a.amount);
        
        // 创建分类容器
        const categoryContainer = document.createElement('div');
        categoryContainer.className = 'category-container';
        
        // 分类标题
        categoryContainer.innerHTML = `
            <div class="category-header">
                <div class="category-title">${category}</div>
                <div class="category-total">
                    <span class="value">¥${(categoryTotal / 10000).toFixed(1)}万</span>
                    <span class="percentage">${categoryPercentage.toFixed(1)}%</span>
                </div>
            </div>
            <div class="category-assets">
        `;
        
        // 添加分类内的产品
        sortedProducts.forEach(product => {
            const productPercentage = totalFinancialAssets > 0 ? (product.amount / totalFinancialAssets) * 100 : 0;
            categoryContainer.innerHTML += `
                <div class="asset-item">
                    <span class="asset-name">${product.productName}</span>
                    <span class="asset-amount">¥${(product.amount / 10000).toFixed(1)}万</span>
                    <span class="asset-percentage">${productPercentage.toFixed(1)}%</span>
                </div>
            `;
        });
        
        categoryContainer.innerHTML += `</div>`;
        categoryAmountsList.appendChild(categoryContainer);
    });
}

// 初始化资产趋势图
function initAssetTrendChart() {
    try {
        const ctx = document.getElementById('assetTrendChart').getContext('2d');
        // 移除固定高度设置，让图表容器自适应
        assetTrendChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: []
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        labels: {
                            font: {
                                family: 'Noto Sans SC',
                                weight: '300',
                                size: 14
                            }
                        }
                    },
                    datalabels: {
                        display: function(context) {
                            // 只在最后一个数据点显示标签
                            return context.dataIndex === context.dataset.data.length - 1;
                        },
                        formatter: function(value) {
                            return (value / 10000).toFixed(1) + '万';
                        },
                        color: function(context) {
                            return context.dataset.borderColor;
                        },
                        font: {
                            family: 'Noto Sans SC',
                            weight: '400',
                            size: 12
                        },
                        position: 'top',
                        align: 'center',
                        anchor: 'bottom',
                        offset: -10
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: '金额 (万元)',
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        grid: {
                            color: '#CCCCCC',
                            lineWidth: 1
                        },
                        ticks: {
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            },
                            callback: function(value) {
                                return (value / 10000).toFixed(1);
                            }
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: '日期',
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        grid: {
                            color: '#CCCCCC',
                            lineWidth: 1
                        },
                        ticks: {
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        }
                    }
                }
            }
        });
        updateAssetTrendChart();
    } catch (error) {
        console.error('初始化资产趋势图失败:', error);
    }
}

// 更新资产趋势图
function updateAssetTrendChart() {
    try {
        const chartType = document.querySelector('input[name="chartType"]:checked').value;
        
        // 按日期分组资产数据
        const assetsByDate = {};
        assets.forEach(asset => {
            if (!assetsByDate[asset.date]) {
                assetsByDate[asset.date] = { financialAssets: 0, fixedAssets: 0, receivables: 0, liabilities: 0 };
            }
            if (asset.type === 'financialAsset') {
                assetsByDate[asset.date].financialAssets += asset.amount;
            } else if (asset.type === 'fixedAsset') {
                assetsByDate[asset.date].fixedAssets += asset.amount;
            } else if (asset.type === 'receivable') {
                assetsByDate[asset.date].receivables += asset.amount;
            } else if (asset.type === 'liability' || asset.type === 'longTermLiability') {
                assetsByDate[asset.date].liabilities += asset.amount;
            }
        });

        // 按日期排序
        const sortedDates = Object.keys(assetsByDate).sort();
        let labels = sortedDates;
        
        // 准备数据集
        let datasets = [];
        
        if (chartType === 'netFinancial') {
            // 净金融资产图表
            datasets = [{
                label: '净金融资产',
                data: sortedDates.map(date => {
                    const dateData = assetsByDate[date];
                    return dateData.financialAssets + dateData.liabilities;
                }),
                borderColor: '#4CAF50', // 绿色
                backgroundColor: 'rgba(76, 175, 80, 0.2)',
                borderWidth: 2,
                tension: 0.3,
                fill: true
            }];
        } else if (chartType === 'net') {
            // 净资产图表
            datasets = [{
                label: '净资产',
                data: sortedDates.map(date => {
                    const dateData = assetsByDate[date];
                    return dateData.financialAssets + dateData.fixedAssets + dateData.receivables + dateData.liabilities;
                }),
                borderColor: '#5AAEF3', // 蓝色
                backgroundColor: 'rgba(90, 174, 243, 0.2)',
                borderWidth: 2,
                tension: 0.3,
                fill: true
            }];
        } else if (chartType === 'financial') {
            // 金融资产图表
            datasets = [{
                label: '金融资产',
                data: sortedDates.map(date => assetsByDate[date].financialAssets),
                borderColor: '#2196F3', // 深蓝色
                backgroundColor: 'rgba(33, 150, 243, 0.2)',
                borderWidth: 2,
                tension: 0.3,
                fill: true
            }];
        } else if (chartType === 'liability') {
            // 负债图表
            datasets = [{
                label: '负债',
                data: sortedDates.map(date => assetsByDate[date].liabilities),
                borderColor: '#F44336', // 红色
                backgroundColor: 'rgba(244, 67, 54, 0.2)',
                borderWidth: 2,
                tension: 0.3,
                fill: true
            }];
        } else if (chartType === 'fixed') {
            // 固定资产图表
            datasets = [{
                label: '固定资产',
                data: sortedDates.map(date => assetsByDate[date].fixedAssets),
                borderColor: '#FF9800', // 橙色
                backgroundColor: 'rgba(255, 152, 0, 0.2)',
                borderWidth: 2,
                tension: 0.3,
                fill: true
            }];
        } else if (chartType === 'receivable') {
            // 应收款图表
            datasets = [{
                label: '应收款',
                data: sortedDates.map(date => assetsByDate[date].receivables),
                borderColor: '#9C27B0', // 紫色
                backgroundColor: 'rgba(156, 39, 176, 0.2)',
                borderWidth: 2,
                tension: 0.3,
                fill: true
            }];
        }

        // 如果没有数据，添加默认值
        if (labels.length === 0) {
            labels = [new Date().toISOString().split('T')[0]];
            datasets.forEach(dataset => {
                dataset.data = [0];
            });
        }

        assetTrendChart.data.labels = labels;
        assetTrendChart.data.datasets = datasets;
        assetTrendChart.update();
    } catch (error) {
        console.error('更新资产趋势图失败:', error);
    }
}

// Excel导入功能
function importExcel(file, importType) {
    if (!file) return;

    if (!importType || (importType !== '1' && importType !== '2')) {
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const firstSheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[firstSheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet);

            // 处理导入的数据
            const importedAssets = jsonData.map(item => {
                // 处理Excel日期格式（序列号）
                let assetDate = item['资产时点'] || new Date().toISOString().split('T')[0];
                if (typeof assetDate === 'number') {
                    // Excel日期序列号转换为JavaScript日期
                    const excelDate = assetDate;
                    const date = new Date((excelDate - 25569) * 86400 * 1000);
                    assetDate = date.toISOString().split('T')[0];
                } else if (typeof assetDate === 'string' && !isNaN(assetDate)) {
                    // 字符串形式的数字日期
                    const excelDate = parseFloat(assetDate);
                    const date = new Date((excelDate - 25569) * 86400 * 1000);
                    assetDate = date.toISOString().split('T')[0];
                }
                
                return {
                    id: Date.now() + Math.random(),
                    platformName: item['平台名称'] || '',
                    productName: item['产品名称'] || '',
                    productShortName: item['产品简称'] || '',
                    amount: parseFloat(item['金额']) || 0,
                    category: item['分类'] || '其他',
                    date: assetDate,
                    type: (item['类型'] === '负债' || item['类型'] === '长期负债') ? 'liability' : item['类型'] === '金融资产' ? 'financialAsset' : item['类型'] === '固定资产' ? 'fixedAsset' : item['类型'] === '应收款' ? 'receivable' : 'asset',
                    description: item['描述'] || '',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                };
            });

            // 自动添加新的分类
            importedAssets.forEach(asset => {
                if (asset.category && !categories.some(cat => cat.name === asset.category)) {
                    const colors = getCategoryColor(asset.category);
                    categories.push({ name: asset.category, color: colors.textColor, bgColor: colors.bgColor, textColor: colors.textColor });
                }
            });

            // 保存导入的数据
            if (importType === '1') {
                // 覆盖原有数据
                assets = importedAssets;
            } else {
                // 追加数据
                assets = [...assets, ...importedAssets];
            }

            saveAssets();
            saveCategories();
            renderCategories();
            updateAssetYearSelector();
            renderAssetsTable();
            updateAssetOverview();
            updateAssetTrendChart();
            alert('Excel导入成功！');
        } catch (error) {
            console.error('Excel导入失败:', error);
            alert('Excel导入失败，请检查文件格式');
        }
    };
    reader.readAsArrayBuffer(file);
}

// 下载Excel模板
function downloadExcelTemplate() {
    // 创建CSV内容
    const csvContent = `平台名称,产品名称,产品简称,金额,分类,资产时点,类型,描述
,,,-,现金,,资产,
,,,-,投资,,资产,
,,,-,房产,,资产,
,,,-,其他,,资产,`;

    // 创建Blob对象
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    // 创建下载链接
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', '资产模板.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// 导出资产数据
function exportAssetsData() {
    // 准备导出数据
    const exportData = assets.map(asset => ({
        '平台名称': asset.platformName,
        '产品名称': asset.productName,
        '产品简称': asset.productShortName || '',
        '金额': asset.amount,
        '分类': asset.category,
        '资产时点': asset.date,
        '类型': asset.type === 'financialAsset' ? '金融资产' : asset.type === 'fixedAsset' ? '固定资产' : asset.type === 'receivable' ? '应收款' : (asset.type === 'liability' || asset.type === 'longTermLiability') ? '负债' : asset.type === 'asset' ? '资产' : '负债',
        '描述': asset.description,
        '更新时间': asset.updatedAt ? new Date(asset.updatedAt).toLocaleString() : ''
    }));

    // 创建工作簿
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    XLSX.utils.book_append_sheet(workbook, worksheet, '资产数据');

    // 添加当天日期到文件名
    const today = new Date().toISOString().split('T')[0];
    XLSX.writeFile(workbook, `资产数据_${today}.xlsx`);
}

// 导出固定资产数据（包含已处置）
function exportFixedAssetsData() {
    // 准备导出数据
    const exportData = [];
    
    // 添加未处置的固定资产
    fixedAssets.forEach((asset, index) => {
        exportData.push({
            '序号': index + 1,
            '资产名称': asset.name,
            '购入价值': asset.purchaseValue,
            '当前价值': asset.currentValue,
            '购买日期': asset.purchaseDate,
            '重量（g）': asset.weight || '',
            '描述': asset.description || '',
            '分类': asset.category,
            '处置状态': '未处置',
            '处置日期': '',
            '处置金额': '',
            '处置备注': ''
        });
    });
    
    // 添加已处置的固定资产
    disposedFixedAssets.forEach((asset, index) => {
        exportData.push({
            '序号': fixedAssets.length + index + 1,
            '资产名称': asset.name,
            '购入价值': asset.purchaseValue,
            '当前价值': '',
            '购买日期': asset.purchaseDate,
            '重量（g）': asset.weight || '',
            '描述': asset.description || '',
            '分类': asset.category,
            '处置状态': '已处置',
            '处置日期': asset.disposeDate,
            '处置金额': asset.disposeAmount,
            '处置备注': asset.disposeRemark || ''
        });
    });

    // 创建工作簿
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    XLSX.utils.book_append_sheet(workbook, worksheet, '固定资产数据');

    // 添加当天日期到文件名
    const today = new Date().toISOString().split('T')[0];
    XLSX.writeFile(workbook, `固定资产数据_${today}.xlsx`);
}

// 导出固定资产明细（包含已处置）
function exportFixedAssetsDetails() {
    // 准备导出数据，包含更详细的信息
    const exportData = [];
    
    // 添加未处置的固定资产
    fixedAssets.forEach(asset => {
        exportData.push({
            '资产名称': asset.name,
            '购入价值': asset.purchaseValue,
            '当前价值': asset.currentValue,
            '购买日期': asset.purchaseDate,
            '分类': asset.category,
            '重量（g）': asset.weight || '',
            '描述': asset.description || '',
            '处置状态': '未处置',
            '处置日期': '',
            '处置金额': '',
            '处置备注': '',
            '创建时间': asset.createdAt ? new Date(asset.createdAt).toLocaleString() : '',
            '更新时间': asset.updatedAt ? new Date(asset.updatedAt).toLocaleString() : ''
        });
    });
    
    // 添加已处置的固定资产
    disposedFixedAssets.forEach(asset => {
        exportData.push({
            '资产名称': asset.name,
            '购入价值': asset.purchaseValue,
            '当前价值': '',
            '购买日期': asset.purchaseDate,
            '分类': asset.category,
            '重量（g）': asset.weight || '',
            '描述': asset.description || '',
            '处置状态': '已处置',
            '处置日期': asset.disposeDate,
            '处置金额': asset.disposeAmount,
            '处置备注': asset.disposeRemark || '',
            '创建时间': asset.createdAt ? new Date(asset.createdAt).toLocaleString() : '',
            '更新时间': asset.updatedAt ? new Date(asset.updatedAt).toLocaleString() : ''
        });
    });

    // 创建工作簿
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    XLSX.utils.book_append_sheet(workbook, worksheet, '固定资产明细');

    // 添加当天日期到文件名
    const today = new Date().toISOString().split('T')[0];
    XLSX.writeFile(workbook, `固定资产明细_${today}.xlsx`);
}

// 导出已处置固定资产
function exportDisposedFixedAssets() {
    // 准备导出数据
    const exportData = soldFixedAssets.map(asset => ({
        '资产名称': asset.name,
        '资产简称': asset.shortName || '',
        '购入价值': asset.purchaseValue,
        '处置金额': asset.disposeAmount,
        '购买日期': asset.purchaseDate,
        '处置日期': asset.disposeDate,
        '分类': asset.category,
        '重量（g）': asset.weight || '',
        '描述': asset.description || '',
        '处置备注': asset.disposeRemark || ''
    }));

    // 创建工作簿
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    XLSX.utils.book_append_sheet(workbook, worksheet, '已处置固定资产');

    // 添加当天日期到文件名
    const today = new Date().toISOString().split('T')[0];
    XLSX.writeFile(workbook, `已处置固定资产_${today}.xlsx`);
}

// 下载已处置固定资产导入模板
function downloadDisposedFixedAssetsTemplate() {
    const templateData = [
        { '资产名称': '示例资产', '资产简称': '示例', '购入价值': 10000, '处置金额': 8000, '购买日期': '2023-01-01', '处置日期': '2024-01-01', '分类': '设备', '重量（g）': '', '描述': '示例描述', '处置备注': '示例备注' }
    ];

    const worksheet = XLSX.utils.json_to_sheet(templateData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, '已处置固定资产模板');
    
    // 添加当天日期到文件名
    const today = new Date().toISOString().split('T')[0];
    XLSX.writeFile(workbook, `已处置固定资产导入模板_${today}.xlsx`);
}

// 导入已处置固定资产
function importDisposedFixedAssets(file) {
    if (!file) return;

    const importType = prompt('请选择导入方式:\n1. 覆盖原有数据\n2. 追加数据\n\n输入数字 1 或 2');
    if (!importType || (importType !== '1' && importType !== '2')) {
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            console.log('开始导入已处置固定资产数据');
            const data = new Uint8Array(e.target.result);
            console.log('文件读取成功，数据长度:', data.length);
            const workbook = XLSX.read(data, { type: 'array' });
            console.log('工作簿读取成功，工作表数量:', workbook.SheetNames.length);
            const firstSheetName = workbook.SheetNames[0];
            console.log('使用工作表:', firstSheetName);
            const worksheet = workbook.Sheets[firstSheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet);
            console.log('数据转换成功，记录数量:', jsonData.length);

            // 处理导入的数据
            const importedAssets = jsonData.map(item => {
                // 处理Excel日期格式（序列号）
                let purchaseDate = item['购买日期'] || new Date().toISOString().split('T')[0];
                if (typeof purchaseDate === 'number') {
                    // Excel日期序列号转换为JavaScript日期
                    const excelDate = purchaseDate;
                    const date = new Date((excelDate - 25569) * 86400 * 1000);
                    purchaseDate = date.toISOString().split('T')[0];
                } else if (typeof purchaseDate === 'string' && !isNaN(purchaseDate)) {
                    // 字符串形式的数字日期
                    const excelDate = parseFloat(purchaseDate);
                    const date = new Date((excelDate - 25569) * 86400 * 1000);
                    purchaseDate = date.toISOString().split('T')[0];
                }

                let disposeDate = item['处置日期'] || new Date().toISOString().split('T')[0];
                if (typeof disposeDate === 'number') {
                    // Excel日期序列号转换为JavaScript日期
                    const excelDate = disposeDate;
                    const date = new Date((excelDate - 25569) * 86400 * 1000);
                    disposeDate = date.toISOString().split('T')[0];
                } else if (typeof disposeDate === 'string' && !isNaN(disposeDate)) {
                    // 字符串形式的数字日期
                    const excelDate = parseFloat(disposeDate);
                    const date = new Date((excelDate - 25569) * 86400 * 1000);
                    disposeDate = date.toISOString().split('T')[0];
                }

                return {
                    id: Date.now().toString() + Math.random().toString(),
                    name: item['资产名称'] || '',
                    shortName: item['资产简称'] || '',
                    purchaseValue: parseFloat(item['购入价值']) || 0,
                    disposeAmount: parseFloat(item['处置金额']) || 0,
                    purchaseDate: purchaseDate,
                    disposeDate: disposeDate,
                    category: item['分类'] || '其他',
                    weight: parseFloat(item['重量（g）']) || parseFloat(item['重量']) || null,
                    description: item['描述'] || '',
                    disposeRemark: item['处置备注'] || '',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                };
            });

            // 自动添加新的分类
            importedAssets.forEach(asset => {
                if (asset.category && !fixedAssetCategories.includes(asset.category)) {
                    fixedAssetCategories.push(asset.category);
                }
            });

            // 保存分类到本地存储
            localStorage.setItem('fixedAssetCategories', JSON.stringify(fixedAssetCategories));

            // 保存导入的数据
            if (importType === '1') {
                // 覆盖原有数据
                soldFixedAssets = importedAssets;
            } else {
                // 追加数据
                soldFixedAssets = [...soldFixedAssets, ...importedAssets];
            }

            saveSoldFixedAssets();
            renderFixedAssetCategories();
            renderDisposedFixedAssetsTable();
            console.log('已处置固定资产导入成功，共导入', jsonData.length, '条记录');
            alert('已处置固定资产导入成功！');
        } catch (error) {
            console.error('已处置固定资产导入失败:', error);
            alert('已处置固定资产导入失败，请检查文件格式');
        }
    };
    reader.onerror = function(e) {
        console.error('文件读取失败:', e);
        alert('文件读取失败，请检查文件是否损坏');
    };
    reader.readAsArrayBuffer(file);
}

// 导出收支数据
function exportIncomeExpenseData() {
    // 准备导出数据
    const exportData = incomeExpenses.map(item => ({
        '类型': item.type === 'income' ? '收入' : '支出',
        '金额': item.amount,
        '分类': item.category,
        '日期': item.date,
        '来源/去向': item.source || item.destination || '',
        '描述': item.description
    }));

    // 创建工作簿
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    XLSX.utils.book_append_sheet(workbook, worksheet, '收支数据');

    // 导出为Excel文件
    XLSX.writeFile(workbook, '收支数据.xlsx');
}

// 一键导出所有数据
function exportAllData() {
    // 创建工作簿
    const workbook = XLSX.utils.book_new();
    
    // 1. 资产数据
    if (assets.length > 0) {
        const assetData = assets.map(asset => ({
            '平台名称': asset.platformName,
            '产品名称': asset.productName,
            '产品简称': asset.productShortName || '',
            '金额': asset.amount,
            '分类': asset.category,
            '资产时点': asset.date,
            '类型': asset.type === 'financialAsset' ? '金融资产' : asset.type === 'fixedAsset' ? '固定资产' : asset.type === 'receivable' ? '应收款' : (asset.type === 'liability' || asset.type === 'longTermLiability') ? '负债' : asset.type === 'asset' ? '资产' : '负债',
            '描述': asset.description
        }));
        const assetWorksheet = XLSX.utils.json_to_sheet(assetData);
        XLSX.utils.book_append_sheet(workbook, assetWorksheet, '资产数据');
    }
    
    // 2. 固定资产数据
    if (fixedAssets.length > 0 || disposedFixedAssets.length > 0) {
        const fixedAssetData = [];
        
        // 未处置的固定资产
        fixedAssets.forEach(asset => {
            fixedAssetData.push({
                '资产名称': asset.name,
                '购入价值': asset.purchaseValue,
                '当前价值': asset.currentValue,
                '购买日期': asset.purchaseDate,
                '分类': asset.category,
                '重量（g）': asset.weight || '',
                '描述': asset.description || '',
                '处置状态': '未处置',
                '处置日期': '',
                '处置金额': '',
                '处置备注': ''
            });
        });
        
        // 已处置的固定资产
        disposedFixedAssets.forEach(asset => {
            fixedAssetData.push({
                '资产名称': asset.name,
                '购入价值': asset.purchaseValue,
                '当前价值': asset.currentValue,
                '购买日期': asset.purchaseDate,
                '分类': asset.category,
                '重量（g）': asset.weight || '',
                '描述': asset.description || '',
                '处置状态': '已处置',
                '处置日期': asset.disposeDate,
                '处置金额': asset.disposeAmount,
                '处置备注': asset.disposeRemark
            });
        });
        
        const fixedAssetWorksheet = XLSX.utils.json_to_sheet(fixedAssetData);
        XLSX.utils.book_append_sheet(workbook, fixedAssetWorksheet, '固定资产数据');
    }
    
    // 3. 收支数据
    if (incomeExpenses.length > 0) {
        const incomeExpenseData = incomeExpenses.map(item => ({
            '类型': item.type === 'income' ? '收入' : '支出',
            '名称': item.name || '',
            '金额': item.amount,
            '分类': item.category,
            '年份': item.year,
            '备注': item.remark || '',
            '创建时间': item.createdAt
        }));
        const incomeExpenseWorksheet = XLSX.utils.json_to_sheet(incomeExpenseData);
        XLSX.utils.book_append_sheet(workbook, incomeExpenseWorksheet, '收支数据');
    }
    
    // 4. 保险数据
    if (insurances.length > 0) {
        const insuranceData = insurances.map(insurance => ({
            '保险名称': insurance.name,
            '保险类型': insurance.category,
            '保险公司': insurance.company,
            '投保人': insurance.holder,
            '被保险人': insurance.insured,
            '保额': insurance.amount,
            '保费': insurance.premium,
            '缴费年限': insurance.paymentYears,
            '保障期限': insurance.term,
            '续保时间': insurance.renewalDate,
            '受益人': insurance.beneficiary,
            '自动续保': insurance.autoRenew,
            '购买渠道': insurance.purchaseChannel,
            '状态': insurance.status,
            '描述': insurance.description || '',
            '文件': insurance.fileUrl || ''
        }));
        const insuranceWorksheet = XLSX.utils.json_to_sheet(insuranceData);
        XLSX.utils.book_append_sheet(workbook, insuranceWorksheet, '保险数据');
    }
    
    // 5. 负债数据
    if (liabilities.length > 0) {
        const liabilityData = liabilities.map(liability => ({
            '负债名称': liability.name,
            '类型': liability.type,
            '金额': liability.amount,
            '利率': liability.interestRate,
            '期限': liability.term,
            '期限单位': liability.termUnit,
            '月供': liability.monthlyPayment,
            '负责人': liability.owner || '',
            '描述': liability.description || '',
            '创建时间': liability.createdAt,
            '更新时间': liability.updatedAt
        }));
        const liabilityWorksheet = XLSX.utils.json_to_sheet(liabilityData);
        XLSX.utils.book_append_sheet(workbook, liabilityWorksheet, '负债数据');
    }
    
    // 添加当天日期到文件名
    const today = new Date().toISOString().split('T')[0];
    XLSX.writeFile(workbook, `家庭资产全量数据_${today}.xlsx`);
}

// 固定资产相关函数

// 添加固定资产
function addFixedAsset() {
    const category = document.getElementById('fixedAssetCategory').value;
    const name = document.getElementById('fixedAssetName').value;
    const purchaseDate = document.getElementById('fixedAssetPurchaseDate').value;
    const purchaseValueInput = document.getElementById('fixedAssetPurchaseValue').value;
    const purchaseValue = purchaseValueInput ? parseFloat(purchaseValueInput) : null;
    const currentValueInput = document.getElementById('fixedAssetCurrentValue').value;
    const currentValue = currentValueInput ? parseFloat(currentValueInput) : null;
    const weightInput = document.getElementById('fixedAssetWeight').value;
    const weight = weightInput ? parseFloat(weightInput) : null;
    const description = document.getElementById('fixedAssetDescription').value;

    if (currentEditFixedAssetId) {
        // 编辑现有固定资产
        const assetIndex = fixedAssets.findIndex(asset => asset.id.toString() === currentEditFixedAssetId.toString());
        if (assetIndex !== -1) {
            fixedAssets[assetIndex] = {
                ...fixedAssets[assetIndex],
                category,
                name,
                purchaseDate,
                purchaseValue,
                currentValue,
                weight,
                description,
                updatedAt: new Date().toISOString()
            };
        }
        currentEditFixedAssetId = null;
    } else {
        // 添加新固定资产
        const fixedAsset = {
            id: Date.now().toString(),
            category,
            name,
            purchaseDate,
            purchaseValue,
            currentValue,
            weight,
            description,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        fixedAssets.push(fixedAsset);
    }

    saveFixedAssets();
    renderFixedAssetsTable();
    updateFixedAssetStats();
    document.getElementById('fixedAssetFormContainer').style.display = 'none';
    document.getElementById('fixedAssetForm').reset();
}

// 渲染固定资产表格
function renderFixedAssetsTable() {
    const fixedAssetTableBody = document.getElementById('fixedAssetTableBody');
    fixedAssetTableBody.innerHTML = '';

    if (fixedAssets.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = `<td colspan="8" style="text-align: center;">暂无固定资产数据</td>`;
        fixedAssetTableBody.appendChild(row);
        return;
    }

    // 按分类分组
    const assetsByCategory = {};
    fixedAssets.forEach(asset => {
        if (!assetsByCategory[asset.category]) {
            assetsByCategory[asset.category] = [];
        }
        assetsByCategory[asset.category].push(asset);
    });

    // 获取所有分类（包括固定分类和新导入的分类）
    const allCategories = [...new Set([...fixedAssetCategories, ...Object.keys(assetsByCategory)])];

    // 按照分类顺序渲染
    allCategories.forEach(category => {
        if (assetsByCategory[category]) {
            // 分类标题行
            const categoryRow = document.createElement('tr');
            categoryRow.className = 'category-header-row';
            categoryRow.innerHTML = `
                <td colspan="8" style="background-color: #f5f5f5; font-weight: bold;">${category}</td>
            `;
            fixedAssetTableBody.appendChild(categoryRow);

            // 分类下的资产行
            assetsByCategory[category].forEach((asset, index) => {
                const row = document.createElement('tr');
                const weightDisplay = asset.category === '黄金' && asset.weight ? `${asset.weight.toFixed(2)}g` : '-';
                const currentValueDisplay = asset.currentValue ? `¥${(asset.currentValue / 10000).toFixed(1)}万` : '-';
                const purchaseValueDisplay = asset.purchaseValue ? `¥${(asset.purchaseValue / 10000).toFixed(1)}万` : '-';
                row.innerHTML = `
                    <td>${index + 1}</td>
                    <td>${asset.name}</td>
                    <td>${purchaseValueDisplay}</td>
                    <td>${currentValueDisplay}</td>
                    <td>${asset.purchaseDate || '-'}</td>
                    <td>${weightDisplay}</td>
                    <td>${asset.description || '-'}</td>
                    <td>
                        <div class="action-dropdown">
                            <button class="btn btn-sm action-btn" onclick="toggleActionMenu(this)">操作</button>
                            <div class="action-menu">
                                <button class="action-item" onclick="editFixedAsset('${asset.id}')">编辑</button>
                                <button class="action-item" onclick="disposeFixedAssetForm('${asset.id}')">处置</button>
                                <button class="action-item delete-item" onclick="deleteFixedAsset('${asset.id}')">删除</button>
                            </div>
                        </div>
                    </td>
                `;
                fixedAssetTableBody.appendChild(row);
            });
        }
    });

    // 更新合计值
    updateFixedAssetTotals();
}

// 删除固定资产
function deleteFixedAsset(id) {
    fixedAssets = fixedAssets.filter(asset => asset.id.toString() !== id.toString());
    saveFixedAssets();
    renderFixedAssetsTable();
}

// 保存固定资产数据
function saveFixedAssets() {
    try {
        localStorage.setItem('fixedAssets', JSON.stringify(fixedAssets));
        console.log('固定资产数据保存成功');
    } catch (error) {
        console.error('固定资产数据保存失败:', error);
        alert('固定资产数据保存失败，请检查浏览器存储权限');
    }
}

// 处置固定资产表单
function disposeFixedAssetForm(id) {
    document.getElementById('disposeFixedAssetId').value = id;
    document.getElementById('disposeFixedAssetFormContainer').style.display = 'block';
}

// 处置固定资产
function disposeFixedAsset() {
    const id = document.getElementById('disposeFixedAssetId').value;
    const disposeDate = document.getElementById('disposeDate').value;
    const disposeAmount = parseFloat(document.getElementById('disposeAmount').value);
    const disposeDescription = document.getElementById('disposeDescription').value;

    // 找到要处置的固定资产
    const assetIndex = fixedAssets.findIndex(asset => asset.id.toString() === id.toString());
    if (assetIndex !== -1) {
        const asset = fixedAssets[assetIndex];
        
        // 创建已处置固定资产记录
        const disposedAsset = {
            id: Date.now().toString(),
            originalId: asset.id,
            name: asset.name,
            purchaseValue: asset.purchaseValue,
            purchaseDate: asset.purchaseDate,
            disposeAmount: disposeAmount,
            disposeDate: disposeDate,
            category: asset.category,
            description: asset.description,
            weight: asset.weight,
            disposeDescription: disposeDescription,
            createdAt: new Date().toISOString()
        };

        // 添加到已处置固定资产列表
        disposedFixedAssets.push(disposedAsset);
        saveDisposedFixedAssets();
        
        // 从固定资产列表中移除
        fixedAssets.splice(assetIndex, 1);
        saveFixedAssets();
        
        // 更新表格
        renderFixedAssetsTable();
        renderDisposedFixedAssetsTable();
        
        // 关闭表单
        document.getElementById('disposeFixedAssetFormContainer').style.display = 'none';
        document.getElementById('disposeFixedAssetForm').reset();
    }
}

// 编辑固定资产
function editFixedAsset(id) {
    const asset = fixedAssets.find(asset => asset.id.toString() === id.toString());
    if (asset) {
        currentEditFixedAssetId = id;
        document.getElementById('fixedAssetCategory').value = asset.category;
        document.getElementById('fixedAssetName').value = asset.name;
        document.getElementById('fixedAssetPurchaseDate').value = asset.purchaseDate || '';
        document.getElementById('fixedAssetPurchaseValue').value = asset.purchaseValue || '';
        document.getElementById('fixedAssetCurrentValue').value = asset.currentValue || '';
        document.getElementById('fixedAssetWeight').value = asset.weight || '';
        document.getElementById('fixedAssetDescription').value = asset.description || '';
        document.getElementById('fixedAssetFormContainer').style.display = 'block';
    }
}

// 渲染已处置固定资产表格
function renderDisposedFixedAssetsTable() {
    const disposedFixedAssetTableBody = document.getElementById('disposedFixedAssetTableBody');
    disposedFixedAssetTableBody.innerHTML = '';

    if (disposedFixedAssets.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = `<td colspan="9" style="text-align: center;">暂无已处置固定资产数据</td>`;
        disposedFixedAssetTableBody.appendChild(row);
        return;
    }

    disposedFixedAssets.forEach(asset => {
        const row = document.createElement('tr');
        const weightDisplay = asset.category === '黄金' && asset.weight ? `${asset.weight.toFixed(2)}g` : '-';
        row.innerHTML = `
            <td>${asset.name}</td>
            <td>¥${(asset.purchaseValue / 10000).toFixed(1)}万</td>
            <td>${asset.purchaseDate}</td>
            <td>¥${(asset.disposeAmount / 10000).toFixed(1)}万</td>
            <td>${asset.disposeDate}</td>
            <td>${asset.category}</td>
            <td>${weightDisplay}</td>
            <td>${asset.disposeDescription || '-'}</td>
            <td>
                <div class="action-dropdown">
                    <button class="btn btn-sm action-btn" onclick="toggleActionMenu(this)">操作</button>
                    <div class="action-menu">
                        <button class="action-item" onclick="editDisposedFixedAsset('${asset.id}')">编辑</button>
                        <button class="action-item delete-item" onclick="deleteDisposedFixedAsset('${asset.id}')">删除</button>
                    </div>
                </div>
            </td>
        `;
        disposedFixedAssetTableBody.appendChild(row);
    });
}

// 删除已处置固定资产
function deleteDisposedFixedAsset(id) {
    disposedFixedAssets = disposedFixedAssets.filter(asset => asset.id !== id);
    saveDisposedFixedAssets();
    renderDisposedFixedAssetsTable();
}

// 编辑已处置固定资产
function editDisposedFixedAsset(id) {
    const asset = disposedFixedAssets.find(asset => asset.id.toString() === id.toString());
    if (asset) {
        currentEditDisposedFixedAssetId = id;
        document.getElementById('editDisposedFixedAssetId').value = asset.id;
        document.getElementById('editDisposedAssetName').value = asset.name;
        document.getElementById('editDisposedPurchaseValue').value = asset.purchaseValue;
        document.getElementById('editDisposedPurchaseDate').value = asset.purchaseDate;
        document.getElementById('editDisposedAmount').value = asset.disposeAmount;
        document.getElementById('editDisposedDate').value = asset.disposeDate;
        document.getElementById('editDisposedCategory').value = asset.category;
        document.getElementById('editDisposedDescription').value = asset.description || '';
        document.getElementById('editDisposedWeight').value = asset.weight || '';
        document.getElementById('editDisposedDisposeDescription').value = asset.disposeDescription || '';
        document.getElementById('editDisposedFixedAssetFormContainer').style.display = 'block';
    }
}

// 保存编辑已处置固定资产
function saveEditDisposedFixedAsset() {
    const id = document.getElementById('editDisposedFixedAssetId').value;
    const name = document.getElementById('editDisposedAssetName').value;
    const purchaseValue = parseFloat(document.getElementById('editDisposedPurchaseValue').value);
    const purchaseDate = document.getElementById('editDisposedPurchaseDate').value;
    const disposeAmount = parseFloat(document.getElementById('editDisposedAmount').value);
    const disposeDate = document.getElementById('editDisposedDate').value;
    const category = document.getElementById('editDisposedCategory').value;
    const description = document.getElementById('editDisposedDescription').value;
    const weight = parseFloat(document.getElementById('editDisposedWeight').value) || null;
    const disposeDescription = document.getElementById('editDisposedDisposeDescription').value;

    const assetIndex = disposedFixedAssets.findIndex(asset => asset.id.toString() === id.toString());
    if (assetIndex !== -1) {
        disposedFixedAssets[assetIndex] = {
            ...disposedFixedAssets[assetIndex],
            name,
            purchaseValue,
            purchaseDate,
            disposeAmount,
            disposeDate,
            category,
            description,
            weight,
            disposeDescription
        };

        saveDisposedFixedAssets();
        renderDisposedFixedAssetsTable();
        document.getElementById('editDisposedFixedAssetFormContainer').style.display = 'none';
        document.getElementById('editDisposedFixedAssetForm').reset();
    }
}

// 导出已处置固定资产数据
function exportDisposedFixedAssetsData() {
    // 准备导出数据
    const exportData = disposedFixedAssets.map(asset => ({
        '资产名称': asset.name,
        '购买价值': asset.purchaseValue,
        '购买日期': asset.purchaseDate,
        '处置金额': asset.disposeAmount,
        '处置日期': asset.disposeDate,
        '分类': asset.category,
        '重量（g）': asset.weight || '',
        '描述': asset.description,
        '处置描述': asset.disposeDescription
    }));

    // 创建工作簿
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    XLSX.utils.book_append_sheet(workbook, worksheet, '已处置固定资产数据');

    // 导出为Excel文件
    XLSX.writeFile(workbook, '已处置固定资产数据.xlsx');
}

// 保存已处置固定资产数据
function saveDisposedFixedAssets() {
    localStorage.setItem('disposedFixedAssets', JSON.stringify(disposedFixedAssets));
}

// 更新固定资产统计
function updateFixedAssetStats() {
    // 分类图标映射
    const categoryIcons = {
        '房产': '🏠',
        '车辆': '🚗',
        '设备': '📱',
        '黄金': '💛',
        '其他': '📦'
    };
    
    // 按分类统计资产数量和黄金重量
    const categoryCounts = {};
    const goldWeight = {};
    fixedAssets.forEach(asset => {
        if (!categoryCounts[asset.category]) {
            categoryCounts[asset.category] = 0;
        }
        categoryCounts[asset.category]++;
        
        if (asset.category === '黄金' && asset.weight) {
            if (!goldWeight[asset.category]) {
                goldWeight[asset.category] = 0;
            }
            goldWeight[asset.category] += asset.weight;
        }
    });

    // 渲染统计结果
    const fixedAssetStatsContainer = document.getElementById('fixedAssetStats');
    if (fixedAssetStatsContainer) {
        fixedAssetStatsContainer.innerHTML = '';
        
        const statsCards = document.createElement('div');
        statsCards.className = 'overview-cards';
        
        // 按分类统计
        Object.entries(categoryCounts).forEach(([category, count]) => {
            const categoryCard = document.createElement('div');
            categoryCard.className = 'overview-card';
            const displayValue = category === '黄金' && goldWeight[category] ? `${goldWeight[category].toFixed(2)}g` : count;
            const icon = categoryIcons[category] || '📦';
            categoryCard.innerHTML = `
                <span class="label">${icon} ${category}</span>
                <span class="value">${displayValue}</span>
            `;
            statsCards.appendChild(categoryCard);
        });
        
        fixedAssetStatsContainer.appendChild(statsCards);
    }
}

// 更新固定资产合计值
function updateFixedAssetTotals() {
    const totalPurchaseValue = fixedAssets.reduce((sum, asset) => sum + asset.purchaseValue, 0);
    const totalCurrentValue = fixedAssets.filter(asset => asset.currentValue).reduce((sum, asset) => sum + asset.currentValue, 0);
    const totalWeight = fixedAssets.filter(asset => asset.category === '黄金' && asset.weight).reduce((sum, asset) => sum + asset.weight, 0);
    
    document.getElementById('totalPurchaseValue').textContent = `¥${(totalPurchaseValue / 10000).toFixed(1)}万`;
    document.getElementById('totalCurrentValue').textContent = `¥${(totalCurrentValue / 10000).toFixed(1)}万`;
    document.getElementById('totalWeight').textContent = `${totalWeight.toFixed(2)}g`;
}

// 渲染固定资产分类
function renderFixedAssetCategories() {
    const fixedAssetCategorySelect = document.getElementById('fixedAssetCategory');
    if (fixedAssetCategorySelect) {
        fixedAssetCategorySelect.innerHTML = '';
        fixedAssetCategories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            fixedAssetCategorySelect.appendChild(option);
        });
    }
}

// 初始化年份选择器
function initYearSelector() {
    const yearSelect = document.getElementById('yearSelect');
    const incomeYearSelect = document.getElementById('incomeYear');
    const expenseYearSelect = document.getElementById('expenseYear');
    
    // 清空现有选项
    yearSelect.innerHTML = '';
    
    // 获取有数据的年份
    const yearsWithData = [...new Set(incomeExpenses.map(item => item.year))].sort();
    const now = new Date().getFullYear();
    
    // 添加"有数据的那年至今"选项
    const allYearsOption = document.createElement('option');
    allYearsOption.value = 'all';
    if (yearsWithData.length > 0) {
        const firstYear = yearsWithData[0];
        allYearsOption.textContent = `${firstYear}年至今`;
    } else {
        allYearsOption.textContent = '所有年份';
    }
    allYearsOption.selected = true; // 默认选择全部年份
    yearSelect.appendChild(allYearsOption);
    
    // 只添加有数据的年份
    if (yearsWithData.length > 0) {
        yearsWithData.forEach(year => {
            const option1 = document.createElement('option');
            option1.value = year;
            option1.textContent = year;
            yearSelect.appendChild(option1);
        });
    }
    
    // 为收入和支出表单生成年份选项（最近10年）
    incomeYearSelect.innerHTML = '';
    expenseYearSelect.innerHTML = '';
    for (let i = now - 9; i <= now + 1; i++) {
        const option2 = document.createElement('option');
        option2.value = i;
        option2.textContent = i;
        if (i === now) {
            option2.selected = true;
        }
        incomeYearSelect.appendChild(option2);
        
        const option3 = document.createElement('option');
        option3.value = i;
        option3.textContent = i;
        if (i === now) {
            option3.selected = true;
        }
        expenseYearSelect.appendChild(option3);
    }
    
    // 设置全局currentYear为年份选择器的当前值
    window.currentYear = yearSelect.value;
    console.log('初始化currentYear为:', window.currentYear);
}

// 渲染固定资产分类列表
function renderFixedAssetCategoriesList() {
    const fixedAssetCategoriesList = document.getElementById('fixedAssetCategoriesList');
    fixedAssetCategoriesList.innerHTML = '';

    fixedAssetCategories.forEach((category, index) => {
        const bgColor = category.bgColor || category.color || getCategoryColor(category.name || category);
        const textColor = category.textColor || 'white';
        const categoryName = category.name || category;
        
        const categoryItem = document.createElement('div');
        categoryItem.className = 'category-item';
        categoryItem.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="background-color: ${bgColor}; color: ${textColor}; padding: 4px 12px; border-radius: 12px;">${categoryName}</span>
                <input type="color" value="${bgColor}" onchange="updateFixedAssetCategoryColor(${index}, this.value, 'bgColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
                <input type="color" value="${textColor}" onchange="updateFixedAssetCategoryColor(${index}, this.value, 'textColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
            </div>
            <div class="category-actions">
                <button class="btn btn-sm" onclick="moveFixedAssetCategory(${index}, 'up')" ${index === 0 ? 'disabled' : ''}>↑</button>
                <button class="btn btn-sm" onclick="moveFixedAssetCategory(${index}, 'down')" ${index === fixedAssetCategories.length - 1 ? 'disabled' : ''}>↓</button>
                <button class="delete-category" onclick="deleteFixedAssetCategory('${categoryName}')">删除</button>
            </div>
        `;
        fixedAssetCategoriesList.appendChild(categoryItem);
    });
}

// 添加固定资产分类
function addFixedAssetCategory() {
    const newCategory = document.getElementById('newFixedAssetCategory').value.trim();
    if (newCategory && !fixedAssetCategories.some(cat => cat.name === newCategory || cat === newCategory)) {
        // 使用自动配色函数
        const colors = getCategoryColor(newCategory);
        fixedAssetCategories.push({ name: newCategory, color: colors.textColor, bgColor: colors.bgColor, textColor: colors.textColor });
        localStorage.setItem('fixedAssetCategories', JSON.stringify(fixedAssetCategories));
        renderFixedAssetCategoriesList();
        renderFixedAssetCategories();
        document.getElementById('newFixedAssetCategory').value = '';
    }
}

// 更新固定资产分类颜色
function updateFixedAssetCategoryColor(index, color, colorType) {
    if (typeof fixedAssetCategories[index] === 'string') {
        // 转换旧格式为新格式
        const categoryName = fixedAssetCategories[index];
        const bgColor = getCategoryColor(categoryName);
        fixedAssetCategories[index] = { name: categoryName, color: bgColor, bgColor: bgColor, textColor: 'white' };
    }
    
    if (colorType === 'bgColor') {
        fixedAssetCategories[index].bgColor = color;
        fixedAssetCategories[index].color = color; // 保持向后兼容
    } else if (colorType === 'textColor') {
        fixedAssetCategories[index].textColor = color;
    } else {
        fixedAssetCategories[index].color = color;
        fixedAssetCategories[index].bgColor = color; // 保持向后兼容
    }
    localStorage.setItem('fixedAssetCategories', JSON.stringify(fixedAssetCategories));
    renderFixedAssetCategoriesList();
}

// 删除固定资产分类
function deleteFixedAssetCategory(category) {
    fixedAssetCategories = fixedAssetCategories.filter(c => {
        if (typeof c === 'string') {
            return c !== category;
        } else {
            return c.name !== category;
        }
    });
    localStorage.setItem('fixedAssetCategories', JSON.stringify(fixedAssetCategories));
    renderFixedAssetCategoriesList();
    renderFixedAssetCategories();
}

// 移动固定资产分类顺序
function moveFixedAssetCategory(index, direction) {
    if (direction === 'up' && index > 0) {
        // 向上移动
        const temp = fixedAssetCategories[index];
        fixedAssetCategories[index] = fixedAssetCategories[index - 1];
        fixedAssetCategories[index - 1] = temp;
    } else if (direction === 'down' && index < fixedAssetCategories.length - 1) {
        // 向下移动
        const temp = fixedAssetCategories[index];
        fixedAssetCategories[index] = fixedAssetCategories[index + 1];
        fixedAssetCategories[index + 1] = temp;
    }
    
    // 保存并重新渲染
    localStorage.setItem('fixedAssetCategories', JSON.stringify(fixedAssetCategories));
    renderFixedAssetCategoriesList();
    renderFixedAssetCategories();
    renderFixedAssetsTable();
}

// 渲染收入分类
function renderIncomeCategories() {
    const incomeCategorySelect = document.getElementById('incomeCategory');
    if (incomeCategorySelect) {
        incomeCategorySelect.innerHTML = '';
        incomeCategories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            incomeCategorySelect.appendChild(option);
        });
    }
}

// 渲染收入分类列表
function renderIncomeCategoriesList() {
    const incomeCategoriesList = document.getElementById('incomeCategoriesList');
    incomeCategoriesList.innerHTML = '';

    incomeCategories.forEach((category, index) => {
        const bgColor = category.bgColor || category.color || getCategoryColor(category.name || category);
        const textColor = category.textColor || 'white';
        const categoryName = category.name || category;
        
        const categoryItem = document.createElement('div');
        categoryItem.className = 'category-item';
        categoryItem.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="background-color: ${bgColor}; color: ${textColor}; padding: 4px 12px; border-radius: 12px;">${categoryName}</span>
                <input type="color" value="${bgColor}" onchange="updateIncomeCategoryColor(${index}, this.value, 'bgColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
                <input type="color" value="${textColor}" onchange="updateIncomeCategoryColor(${index}, this.value, 'textColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
            </div>
            <button class="delete-category" onclick="deleteIncomeCategory('${categoryName}')">删除</button>
        `;
        incomeCategoriesList.appendChild(categoryItem);
    });
}

// 添加收入分类
function addIncomeCategory() {
    const newCategory = document.getElementById('newIncomeCategory').value.trim();
    if (newCategory && !incomeCategories.some(cat => cat.name === newCategory || cat === newCategory)) {
        // 使用自动配色函数
        const colors = getCategoryColor(newCategory);
        incomeCategories.push({ name: newCategory, color: colors.textColor, bgColor: colors.bgColor, textColor: colors.textColor });
        localStorage.setItem('incomeCategories', JSON.stringify(incomeCategories));
        renderIncomeCategoriesList();
        renderIncomeCategories();
        document.getElementById('newIncomeCategory').value = '';
    }
}

// 更新收入分类颜色
function updateIncomeCategoryColor(index, color, colorType) {
    if (typeof incomeCategories[index] === 'string') {
        // 转换旧格式为新格式
        const categoryName = incomeCategories[index];
        const bgColor = getCategoryColor(categoryName);
        incomeCategories[index] = { name: categoryName, color: bgColor, bgColor: bgColor, textColor: 'white' };
    }
    
    if (colorType === 'bgColor') {
        incomeCategories[index].bgColor = color;
        incomeCategories[index].color = color; // 保持向后兼容
    } else if (colorType === 'textColor') {
        incomeCategories[index].textColor = color;
    } else {
        incomeCategories[index].color = color;
        incomeCategories[index].bgColor = color; // 保持向后兼容
    }
    localStorage.setItem('incomeCategories', JSON.stringify(incomeCategories));
    renderIncomeCategoriesList();
}

// 删除收入分类
function deleteIncomeCategory(category) {
    incomeCategories = incomeCategories.filter(c => {
        if (typeof c === 'string') {
            return c !== category;
        } else {
            return c.name !== category;
        }
    });
    localStorage.setItem('incomeCategories', JSON.stringify(incomeCategories));
    renderIncomeCategoriesList();
    renderIncomeCategories();
}

// 渲染支出分类
function renderExpenseCategories() {
    const expenseCategorySelect = document.getElementById('expenseCategory');
    if (expenseCategorySelect) {
        expenseCategorySelect.innerHTML = '';
        expenseCategories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            expenseCategorySelect.appendChild(option);
        });
    }
}

// 渲染支出分类列表
function renderExpenseCategoriesList() {
    const expenseCategoriesList = document.getElementById('expenseCategoriesList');
    expenseCategoriesList.innerHTML = '';

    expenseCategories.forEach((category, index) => {
        const bgColor = category.bgColor || category.color || getCategoryColor(category.name || category);
        const textColor = category.textColor || 'white';
        const categoryName = category.name || category;
        
        const categoryItem = document.createElement('div');
        categoryItem.className = 'category-item';
        categoryItem.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="background-color: ${bgColor}; color: ${textColor}; padding: 4px 12px; border-radius: 12px;">${categoryName}</span>
                <input type="color" value="${bgColor}" onchange="updateExpenseCategoryColor(${index}, this.value, 'bgColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
                <input type="color" value="${textColor}" onchange="updateExpenseCategoryColor(${index}, this.value, 'textColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
            </div>
            <button class="delete-category" onclick="deleteExpenseCategory('${categoryName}')">删除</button>
        `;
        expenseCategoriesList.appendChild(categoryItem);
    });
}

// 添加支出分类
function addExpenseCategory() {
    const newCategory = document.getElementById('newExpenseCategory').value.trim();
    if (newCategory && !expenseCategories.some(cat => cat.name === newCategory || cat === newCategory)) {
        // 使用自动配色函数
        const colors = getCategoryColor(newCategory);
        expenseCategories.push({ name: newCategory, color: colors.textColor, bgColor: colors.bgColor, textColor: colors.textColor });
        localStorage.setItem('expenseCategories', JSON.stringify(expenseCategories));
        renderExpenseCategoriesList();
        renderExpenseCategories();
        document.getElementById('newExpenseCategory').value = '';
    }
}

// 更新支出分类颜色
function updateExpenseCategoryColor(index, color, colorType) {
    if (typeof expenseCategories[index] === 'string') {
        // 转换旧格式为新格式
        const categoryName = expenseCategories[index];
        const bgColor = getCategoryColor(categoryName);
        expenseCategories[index] = { name: categoryName, color: bgColor, bgColor: bgColor, textColor: 'white' };
    }
    
    if (colorType === 'bgColor') {
        expenseCategories[index].bgColor = color;
        expenseCategories[index].color = color; // 保持向后兼容
    } else if (colorType === 'textColor') {
        expenseCategories[index].textColor = color;
    } else {
        expenseCategories[index].color = color;
        expenseCategories[index].bgColor = color; // 保持向后兼容
    }
    localStorage.setItem('expenseCategories', JSON.stringify(expenseCategories));
    renderExpenseCategoriesList();
}

// 删除支出分类
function deleteExpenseCategory(category) {
    expenseCategories = expenseCategories.filter(c => {
        if (typeof c === 'string') {
            return c !== category;
        } else {
            return c.name !== category;
        }
    });
    localStorage.setItem('expenseCategories', JSON.stringify(expenseCategories));
    renderExpenseCategoriesList();
    renderExpenseCategories();
}

// 导入固定资产
function importFixedAssets(file, importType) {
    if (!file) return;

    if (!importType || (importType !== '1' && importType !== '2')) {
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            console.log('开始导入固定资产数据');
            const data = new Uint8Array(e.target.result);
            console.log('文件读取成功，数据长度:', data.length);
            const workbook = XLSX.read(data, { type: 'array' });
            console.log('工作簿读取成功，工作表数量:', workbook.SheetNames.length);
            const firstSheetName = workbook.SheetNames[0];
            console.log('使用工作表:', firstSheetName);
            const worksheet = workbook.Sheets[firstSheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet);
            console.log('数据转换成功，记录数量:', jsonData.length);

            const importedAssets = [];
            const importedDisposedAssets = [];

            // 处理导入的数据
            jsonData.forEach(item => {
                // 处理Excel日期格式（序列号）
                let purchaseDate = item['购买日期'] || new Date().toISOString().split('T')[0];
                if (typeof purchaseDate === 'number') {
                    // Excel日期序列号转换为JavaScript日期
                    const excelDate = purchaseDate;
                    const date = new Date((excelDate - 25569) * 86400 * 1000);
                    purchaseDate = date.toISOString().split('T')[0];
                } else if (typeof purchaseDate === 'string' && !isNaN(purchaseDate)) {
                    // 字符串形式的数字日期
                    const excelDate = parseFloat(purchaseDate);
                    const date = new Date((excelDate - 25569) * 86400 * 1000);
                    purchaseDate = date.toISOString().split('T')[0];
                }

                // 处理处置日期
                let disposeDate = item['处置日期'] || '';
                if (disposeDate && typeof disposeDate === 'number') {
                    // Excel日期序列号转换为JavaScript日期
                    const excelDate = disposeDate;
                    const date = new Date((excelDate - 25569) * 86400 * 1000);
                    disposeDate = date.toISOString().split('T')[0];
                } else if (disposeDate && typeof disposeDate === 'string' && !isNaN(disposeDate)) {
                    // 字符串形式的数字日期
                    const excelDate = parseFloat(disposeDate);
                    const date = new Date((excelDate - 25569) * 86400 * 1000);
                    disposeDate = date.toISOString().split('T')[0];
                }

                const assetId = Date.now().toString() + Math.random().toString();
                const commonData = {
                    id: assetId,
                    name: item['资产名称'] || '',
                    purchaseValue: parseFloat(item['购入价值']) || parseFloat(item['价值']) || 0,
                    purchaseDate: purchaseDate,
                    category: item['分类'] || '其他',
                    weight: parseFloat(item['重量（g）']) || parseFloat(item['重量']) || null,
                    description: item['描述'] || '',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                };

                // 检查是否为已处置资产
                const disposeStatus = item['处置状态'] || '';
                if (disposeStatus === '已处置' || item['处置日期'] || item['处置金额']) {
                    // 已处置资产
                    importedDisposedAssets.push({
                        ...commonData,
                        disposeDate: disposeDate,
                        disposeAmount: parseFloat(item['处置金额']) || 0,
                        disposeRemark: item['处置备注'] || ''
                    });
                } else {
                    // 未处置资产
                    importedAssets.push({
                        ...commonData,
                        currentValue: parseFloat(item['当前价值']) || parseFloat(item['价值']) || 0
                    });
                }
            });

            // 自动添加新的分类
            [...importedAssets, ...importedDisposedAssets].forEach(asset => {
                if (asset.category && !fixedAssetCategories.some(cat => cat.name === asset.category)) {
                    const colors = getCategoryColor(asset.category);
                    fixedAssetCategories.push({ name: asset.category, color: colors.textColor, bgColor: colors.bgColor, textColor: colors.textColor });
                }
            });

            // 保存分类到本地存储
            localStorage.setItem('fixedAssetCategories', JSON.stringify(fixedAssetCategories));

            // 保存导入的数据
            if (importType === '1') {
                // 覆盖原有数据
                fixedAssets = importedAssets;
                disposedFixedAssets = importedDisposedAssets;
            } else {
                // 追加数据
                fixedAssets = [...fixedAssets, ...importedAssets];
                disposedFixedAssets = [...disposedFixedAssets, ...importedDisposedAssets];
            }

            saveFixedAssets();
            saveDisposedFixedAssets();
            renderFixedAssetCategories();
            renderFixedAssetsTable();
            renderDisposedFixedAssetsTable();
            updateFixedAssetStats();
            console.log('固定资产导入成功，共导入', importedAssets.length, '条未处置记录，', importedDisposedAssets.length, '条已处置记录');
            alert('固定资产导入成功！');
        } catch (error) {
            console.error('固定资产导入失败:', error);
            alert('固定资产导入失败，请检查文件格式');
        }
    };
    reader.onerror = function(e) {
        console.error('文件读取失败:', e);
        alert('文件读取失败，请检查文件是否损坏');
    };
    reader.readAsArrayBuffer(file);
}

// 下载固定资产模板
function downloadFixedAssetsTemplate() {
    // 创建CSV内容
    const csvContent = `资产名称,购入价值,当前价值,购买日期,分类,重量（g）,描述,处置状态,处置日期,处置金额,处置备注
,,,-,房产,,,,未处置,,,
,,,-,车辆,,,,未处置,,,
,,,-,设备,,,,未处置,,,
,,,-,黄金,,,,未处置,,,
,,,-,其他,,,,未处置,,,
,,,-,房产,,,,已处置,,,
`;

    // 创建Blob对象
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    // 创建下载链接
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', '固定资产模板.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// 备份数据
function backupData() {
    try {
        console.log('开始备份数据');
        
        // 检查所有数据是否存在，不存在则初始化为空数组
        const backupData = {
            assets: assets || [],
            categories: categories || [],
            fixedAssets: fixedAssets || [],
            soldFixedAssets: soldFixedAssets || [],
            fixedAssetCategories: fixedAssetCategories || [],
            incomeExpenses: incomeExpenses || [],
            headerConfig: headerConfig || {},
            backupDate: new Date().toISOString()
        };

        console.log('备份数据准备完成');
        
        // 尝试序列化数据
        let jsonString;
        try {
            jsonString = JSON.stringify(backupData, null, 2);
            console.log('数据序列化成功');
        } catch (jsonError) {
            console.error('数据序列化失败:', jsonError);
            alert('数据序列化失败，请检查数据格式');
            return;
        }
        
        // 创建Blob对象
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        console.log('Blob创建完成，准备下载');
        // 创建下载链接
        const link = document.createElement('a');
        link.href = url;
        link.download = `家庭资产备份_${new Date().toISOString().split('T')[0]}.json`;
        link.style.display = 'none';
        document.body.appendChild(link);
        
        // 触发点击事件
        link.click();
        
        // 清理
        setTimeout(() => {
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            console.log('备份完成');
            alert('数据备份成功！');
        }, 100);
    } catch (error) {
        console.error('备份失败:', error);
        alert('备份失败，请检查控制台错误信息');
    }
}

// 恢复数据
function restoreData(file) {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const backupData = JSON.parse(e.target.result);
            
            // 恢复数据
            assets = backupData.assets || [];
            categories = backupData.categories || ['现金', '投资', '房产', '其他'];
            fixedAssets = backupData.fixedAssets || [];
            soldFixedAssets = backupData.soldFixedAssets || [];
            fixedAssetCategories = backupData.fixedAssetCategories || ['房产', '车辆', '设备', '其他'];
            incomeExpenses = backupData.incomeExpenses || [];
            headerConfig = backupData.headerConfig || {
                title: '家庭资产管理',
                subtitle: '记录和管理家庭资产情况'
            };

            // 保存数据
            saveAssets();
            saveCategories();
            saveFixedAssets();
            saveSoldFixedAssets();
            localStorage.setItem('fixedAssetCategories', JSON.stringify(fixedAssetCategories));
            saveIncomeExpenses();
            localStorage.setItem('headerConfig', JSON.stringify(headerConfig));

            // 更新页面
            initHeader();
            renderCategories();
            renderFixedAssetCategories();
            renderAssetsTable();
            renderFixedAssetsTable();
            renderSoldFixedAssetsTable();
            renderIncomeExpenseTable();
            updateAssetOverview();
            updateIncomeExpenseOverview();
            updateAssetTrendChart();
            updateIncomeExpenseCharts();

            alert('数据恢复成功！');
        } catch (error) {
            console.error('数据恢复失败:', error);
            alert('数据恢复失败，请检查文件格式');
        }
    };
    reader.readAsText(file);
}

// 收支分析相关函数

// 添加收入
function addIncome() {
    const amount = parseFloat(document.getElementById('incomeAmount').value);
    const category = document.getElementById('incomeCategory').value;
    const year = parseInt(document.getElementById('incomeYear').value);
    const name = document.getElementById('incomeName').value;
    const remark = document.getElementById('incomeRemark').value;
    const editId = document.getElementById('incomeForm').getAttribute('data-edit-id');

    if (editId) {
        // 编辑现有收入
        const index = incomeExpenses.findIndex(item => item.id == editId);
        if (index !== -1) {
            incomeExpenses[index] = {
                ...incomeExpenses[index],
                amount,
                category,
                year,
                name,
                remark
            };
        }
        document.getElementById('incomeForm').removeAttribute('data-edit-id');
    } else {
        // 添加新收入
        const income = {
            id: Date.now(),
            type: 'income',
            amount,
            category,
            year,
            name,
            remark,
            createdAt: new Date().toISOString()
        };
        incomeExpenses.push(income);
    }

    saveIncomeExpenses();
    renderIncomeExpenseTable();
    updateIncomeExpenseOverview();
    updateIncomeExpenseCharts();
    updateAllYearsChart();
    updateYearlyIncomeChart();
    updateYearlyExpenseChart();
    updateIncomeBarChart();
    updateExpenseBarChart();
    initYearSelector(); // 重新初始化年份选择器，更新有数据的年份
    document.getElementById('incomeFormContainer').style.display = 'none';
    document.getElementById('incomeForm').reset();
}

// 添加支出
function addExpense() {
    const amount = parseFloat(document.getElementById('expenseAmount').value);
    const category = document.getElementById('expenseCategory').value;
    const year = parseInt(document.getElementById('expenseYear').value);
    const name = document.getElementById('expenseName').value;
    const remark = document.getElementById('expenseRemark').value;
    const editId = document.getElementById('expenseForm').getAttribute('data-edit-id');

    if (editId) {
        // 编辑现有支出
        const index = incomeExpenses.findIndex(item => item.id == editId);
        if (index !== -1) {
            incomeExpenses[index] = {
                ...incomeExpenses[index],
                amount,
                category,
                year,
                name,
                remark
            };
        }
        document.getElementById('expenseForm').removeAttribute('data-edit-id');
    } else {
        // 添加新支出
        const expense = {
            id: Date.now(),
            type: 'expense',
            amount,
            category,
            year,
            name,
            remark,
            createdAt: new Date().toISOString()
        };
        incomeExpenses.push(expense);
    }

    saveIncomeExpenses();
    renderIncomeExpenseTable();
    updateIncomeExpenseOverview();
    updateIncomeExpenseCharts();
    updateAllYearsChart();
    updateYearlyIncomeChart();
    updateYearlyExpenseChart();
    updateIncomeBarChart();
    updateExpenseBarChart();
    initYearSelector(); // 重新初始化年份选择器，更新有数据的年份
    document.getElementById('expenseFormContainer').style.display = 'none';
    document.getElementById('expenseForm').reset();
}

// 渲染收支表格
function renderIncomeExpenseTable() {
    const incomeExpenseTableBody = document.getElementById('incomeExpenseTableBody');
    incomeExpenseTableBody.innerHTML = '';

    // 过滤数据
    const filteredData = window.currentYear === 'all' ? incomeExpenses : incomeExpenses.filter(item => item.year == window.currentYear);

    if (filteredData.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = `<td colspan="8" style="text-align: center;">暂无收支数据</td>`;
        incomeExpenseTableBody.appendChild(row);
        return;
    }

    // 分离收入和支出
    const incomeData = filteredData.filter(item => item.type === 'income').sort((a, b) => b.amount - a.amount);
    const expenseData = filteredData.filter(item => item.type === 'expense').sort((a, b) => b.amount - a.amount);

    // 计算最大值用于条形图
    const maxIncome = incomeData.length > 0 ? Math.max(...incomeData.map(item => item.amount)) : 0;
    const maxExpense = expenseData.length > 0 ? Math.max(...expenseData.map(item => item.amount)) : 0;

    // 显示收入部分
    if (incomeData.length > 0) {
        const incomeHeader = document.createElement('tr');
        incomeHeader.innerHTML = `<td colspan="8" style="font-weight: bold; background-color: #f8f9fa;">收入明细</td>`;
        incomeExpenseTableBody.appendChild(incomeHeader);

        incomeData.forEach((item, index) => {
            const percentage = maxIncome > 0 ? (item.amount / maxIncome) * 100 : 0;
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${item.name || '-'}</td>
                <td>收入</td>
                <td style="position: relative; padding: 5px 0;">
                    <div style="position: relative; width: 100%; height: 20px;">
                        <div style="width: 100%; height: 100%; background-color: #f0f0f0; border-radius: 3px;"></div>
                        <div style="position: absolute; top: 0; left: 0; width: ${percentage}%; height: 100%; background-color: #10b981; border-radius: 3px;"></div>
                        <span style="position: absolute; top: 0; left: 10px; line-height: 20px; font-weight: bold; color: #333; z-index: 1;">${(item.amount / 10000).toFixed(1)}万</span>
                    </div>
                </td>
                <td><span class="category-tag ${item.category}">${item.category}</span></td>
                <td>${item.year}</td>
                <td>${item.remark || '-'}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn" onclick="editIncomeExpense('${item.id}')">✏️</button>
                        <button class="action-btn" onclick="deleteIncomeExpense('${item.id}')">🗑️</button>
                    </div>
                </td>
            `;
            incomeExpenseTableBody.appendChild(row);
        });
    }

    // 显示支出部分
    if (expenseData.length > 0) {
        const expenseHeader = document.createElement('tr');
        expenseHeader.innerHTML = `<td colspan="8" style="font-weight: bold; background-color: #f8f9fa; margin-top: 20px;">支出明细</td>`;
        incomeExpenseTableBody.appendChild(expenseHeader);

        expenseData.forEach((item, index) => {
            const percentage = maxExpense > 0 ? (item.amount / maxExpense) * 100 : 0;
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${item.name || '-'}</td>
                <td>支出</td>
                <td style="position: relative; padding: 5px 0;">
                    <div style="position: relative; width: 100%; height: 20px;">
                        <div style="width: 100%; height: 100%; background-color: #f0f0f0; border-radius: 3px;"></div>
                        <div style="position: absolute; top: 0; left: 0; width: ${percentage}%; height: 100%; background-color: #f05252; border-radius: 3px;"></div>
                        <span style="position: absolute; top: 0; left: 10px; line-height: 20px; font-weight: bold; color: #333; z-index: 1;">${(item.amount / 10000).toFixed(1)}万</span>
                    </div>
                </td>
                <td><span class="category-tag ${item.category}">${item.category}</span></td>
                <td>${item.year}</td>
                <td>${item.remark || '-'}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn" onclick="editIncomeExpense('${item.id}')">✏️</button>
                        <button class="action-btn" onclick="deleteIncomeExpense('${item.id}')">🗑️</button>
                    </div>
                </td>
            `;
            incomeExpenseTableBody.appendChild(row);
        });
    }
}

// 删除收支记录
function deleteIncomeExpense(id) {
    incomeExpenses = incomeExpenses.filter(item => item.id !== id);
    saveIncomeExpenses();
    renderIncomeExpenseTable();
    updateIncomeExpenseOverview();
    updateIncomeExpenseCharts();
    updateAllYearsChart();
    updateYearlyIncomeChart();
    updateYearlyExpenseChart();
    updateIncomeBarChart();
    updateExpenseBarChart();
    initYearSelector(); // 重新初始化年份选择器，更新有数据的年份
}

// 编辑收支记录
function editIncomeExpense(id) {
    const item = incomeExpenses.find(item => item.id === id);
    if (item) {
        if (item.type === 'income') {
            // 编辑收入
            document.getElementById('incomeAmount').value = item.amount;
            document.getElementById('incomeCategory').value = item.category;
            document.getElementById('incomeName').value = item.name || '';
            document.getElementById('incomeYear').value = item.year;
            document.getElementById('incomeRemark').value = item.remark || '';
            document.getElementById('incomeFormContainer').style.display = 'block';
            // 这里可以添加一个隐藏字段来标记是编辑模式
            document.getElementById('incomeForm').setAttribute('data-edit-id', item.id);
        } else {
            // 编辑支出
            document.getElementById('expenseAmount').value = item.amount;
            document.getElementById('expenseCategory').value = item.category;
            document.getElementById('expenseName').value = item.name || '';
            document.getElementById('expenseYear').value = item.year;
            document.getElementById('expenseRemark').value = item.remark || '';
            document.getElementById('expenseFormContainer').style.display = 'block';
            // 这里可以添加一个隐藏字段来标记是编辑模式
            document.getElementById('expenseForm').setAttribute('data-edit-id', item.id);
        }
    }
}

// 下载收支模板
function downloadIncomeExpenseTemplate() {
    // 创建CSV内容
    const csvContent = `类型,名称,分类,金额,年份,备注
收入,,工资,,2024,
收入,,投资收益,,2024,
收入,,其他收入,,2024,
支出,,餐饮,,2024,
支出,,购物,,2024,
支出,,交通,,2024,
支出,,娱乐,,2024,
支出,,医疗,,2024,
支出,,教育,,2024,
支出,,其他支出,,2024,`;

    // 创建Blob对象
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    // 创建下载链接
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', '收支模板.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// 导入收支Excel数据
function importIncomeExpenseExcel(file, importType) {
    if (!file) return;

    if (!importType || (importType !== '1' && importType !== '2')) {
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        let processedData = [];
        let hasError = false;
        
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const firstSheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[firstSheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet);

            // 处理导入的数据
            processedData = jsonData.map(item => {
                const type = item['类型'] === '支出' ? 'expense' : 'income';
                return {
                    id: Date.now().toString() + Math.random().toString() + Math.random().toString(),
                    type,
                    name: item['名称'] || '',
                    category: item['分类'] || (type === 'income' ? '其他收入' : '其他支出'),
                    amount: parseFloat(item['金额']) || 0,
                    year: parseInt(item['年份']) || new Date().getFullYear(),
                    remark: item['备注'] || '',
                    createdAt: new Date().toISOString()
                };
            });

            // 自动添加新的分类
            processedData.forEach(item => {
                if (item.category) {
                    if (item.type === 'income' && !incomeCategories.some(cat => cat.name === item.category)) {
                        const colors = getCategoryColor(item.category);
                        incomeCategories.push({ name: item.category, color: colors.textColor, bgColor: colors.bgColor, textColor: colors.textColor });
                    } else if (item.type === 'expense' && !expenseCategories.some(cat => cat.name === item.category)) {
                        const colors = getCategoryColor(item.category);
                        expenseCategories.push({ name: item.category, color: colors.textColor, bgColor: colors.bgColor, textColor: colors.textColor });
                    }
                }
            });

            // 保存导入的数据
            if (importType === '1') {
                // 覆盖原有数据
                incomeExpenses = processedData;
            } else {
                // 追加数据
                incomeExpenses = [...incomeExpenses, ...processedData];
            }

        } catch (error) {
            console.error('Excel导入过程中出现错误:', error);
            hasError = true;
        }
        
        // 无论是否出错，都尝试保存数据和更新UI
        try {
            // 只在有数据时保存
            if (processedData.length > 0) {
                saveIncomeExpenses();
                saveIncomeCategories();
                saveExpenseCategories();
            }
            
            // 更新UI
            renderIncomeCategories();
            renderExpenseCategories();
            
            // 将年份选择器设置为"全部年份"，确保显示所有导入的数据
            const yearSelect = document.getElementById('yearSelect');
            if (yearSelect) {
                yearSelect.value = 'all';
                window.currentYear = 'all';
            }
            
            renderIncomeExpenseTable();
            updateIncomeExpenseOverview();
            updateIncomeExpenseCharts();
            updateAllYearsChart();
            updateYearlyIncomeChart();
            updateYearlyExpenseChart();
            initYearSelector(); // 重新初始化年份选择器，更新有数据的年份
            
            if (hasError) {
                console.log('数据已保存，UI已更新');
                alert('Excel导入过程中出现错误，但数据已保存');
            } else {
                console.log('收支数据导入成功，共导入', processedData.length, '条记录');
                alert('Excel导入成功！');
            }
        } catch (uiError) {
            console.error('更新UI时出现错误:', uiError);
            alert('Excel导入失败，请检查文件格式');
        }
    };
    reader.readAsArrayBuffer(file);
}

// 导出收支数据
function exportIncomeExpenseData() {
    // 准备导出数据
    const exportData = incomeExpenses.map(item => ({
        '类型': item.type === 'income' ? '收入' : '支出',
        '名称': item.name || '',
        '分类': item.category,
        '金额': item.amount,
        '年份': item.year,
        '备注': item.remark || ''
    }));

    // 创建工作簿
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    XLSX.utils.book_append_sheet(workbook, worksheet, '收支数据');

    // 添加当天日期到文件名
    const today = new Date().toISOString().split('T')[0];
    XLSX.writeFile(workbook, `收支数据_${today}.xlsx`);
}

// 更新收支概览
function updateIncomeExpenseOverview() {
    // 过滤数据
    const filteredData = window.currentYear === 'all' ? incomeExpenses : incomeExpenses.filter(item => item.year == window.currentYear);
    
    const totalIncome = filteredData.filter(item => item.type === 'income').reduce((sum, item) => sum + item.amount, 0);
    const totalExpense = filteredData.filter(item => item.type === 'expense').reduce((sum, item) => sum + item.amount, 0);
    const balance = totalIncome - totalExpense;

    document.getElementById('totalIncome').textContent = `¥${(totalIncome / 10000).toFixed(1)}万`;
    document.getElementById('totalExpense').textContent = `¥${(totalExpense / 10000).toFixed(1)}万`;
    document.getElementById('balance').textContent = `¥${(balance / 10000).toFixed(1)}万`;
}

// 初始化收支表格
function initIncomeExpenseCharts() {
    updateIncomeExpenseCharts();
}

// 更新收支表格
function updateIncomeExpenseCharts() {
    // 过滤数据
    const filteredData = window.currentYear === 'all' ? incomeExpenses : incomeExpenses.filter(item => item.year == window.currentYear);
    
    // 更新收入分类表格
    const incomeByCategory = {};
    filteredData.filter(item => item.type === 'income').forEach(item => {
        if (!incomeByCategory[item.category]) {
            incomeByCategory[item.category] = 0;
        }
        incomeByCategory[item.category] += item.amount;
    });
    renderIncomeCategoryTable(incomeByCategory);

    // 更新支出分类表格
    const expenseByCategory = {};
    filteredData.filter(item => item.type === 'expense').forEach(item => {
        if (!expenseByCategory[item.category]) {
            expenseByCategory[item.category] = 0;
        }
        expenseByCategory[item.category] += item.amount;
    });

    // 按金额降序排序支出数据
    const sortedExpenseData = Object.entries(expenseByCategory)
        .sort((a, b) => b[1] - a[1]);
    
    // 更新支出分类表格
    renderExpenseCategoryTable(Object.fromEntries(sortedExpenseData));
}

// 渲染收入分类表格
function renderIncomeCategoryTable(incomeByCategory) {
    const incomeCategoryTable = document.getElementById('incomeCategoryTable');
    incomeCategoryTable.innerHTML = '';
    
    const totalIncome = Object.values(incomeByCategory).reduce((sum, amount) => sum + amount, 0);
    
    // 按照金额倒序排列
    const sortedIncomeData = Object.entries(incomeByCategory)
        .sort((a, b) => b[1] - a[1]);
    
    sortedIncomeData.forEach(([category, amount]) => {
        const percentage = totalIncome > 0 ? (amount / totalIncome * 100).toFixed(1) : '0.0';
        const categoryItem = document.createElement('div');
        categoryItem.className = 'category-item income-item';
        categoryItem.innerHTML = `
            <div class="category-info">
                <span class="category-name">${category}</span>
                <span class="category-percentage">${percentage}%</span>
            </div>
            <span class="category-amount">¥${(amount / 10000).toFixed(1)}万</span>
        `;
        incomeCategoryTable.appendChild(categoryItem);
    });
    
    if (Object.keys(incomeByCategory).length === 0) {
        const emptyItem = document.createElement('div');
        emptyItem.className = 'category-item empty-item';
        emptyItem.innerHTML = '暂无收入数据';
        incomeCategoryTable.appendChild(emptyItem);
    }
}

// 渲染支出分类表格
function renderExpenseCategoryTable(expenseByCategory) {
    const expenseCategoryTable = document.getElementById('expenseCategoryTable');
    expenseCategoryTable.innerHTML = '';
    
    const totalExpense = Object.values(expenseByCategory).reduce((sum, amount) => sum + amount, 0);
    
    // 按照金额倒序排列
    const sortedExpenseData = Object.entries(expenseByCategory)
        .sort((a, b) => b[1] - a[1]);
    
    sortedExpenseData.forEach(([category, amount]) => {
        const percentage = totalExpense > 0 ? (amount / totalExpense * 100).toFixed(1) : '0.0';
        const categoryItem = document.createElement('div');
        categoryItem.className = 'category-item expense-item';
        categoryItem.innerHTML = `
            <div class="category-info">
                <span class="category-name">${category}</span>
                <span class="category-percentage">${percentage}%</span>
            </div>
            <span class="category-amount">-¥${(amount / 10000).toFixed(1)}万</span>
        `;
        expenseCategoryTable.appendChild(categoryItem);
    });
    
    if (Object.keys(expenseByCategory).length === 0) {
        const emptyItem = document.createElement('div');
        emptyItem.className = 'category-item empty-item';
        emptyItem.innerHTML = '暂无支出数据';
        expenseCategoryTable.appendChild(emptyItem);
    }
}

// 保存收支数据
function saveIncomeExpenses() {
    localStorage.setItem('incomeExpenses', JSON.stringify(incomeExpenses));
}

// 初始化历年收支趋势图表
function initAllYearsChart() {
    try {
        const ctx = document.getElementById('allYearsChart').getContext('2d');
        allYearsChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [
                    {
                        label: '收入',
                        data: [],
                        borderColor: '#5AAEF3', // 蓝色
                        backgroundColor: 'rgba(90, 174, 243, 0.6)',
                        borderWidth: 2,
                        type: 'line',
                        yAxisID: 'y',
                        pointBackgroundColor: '#5AAEF3',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        pointRadius: 4,
                        pointHoverRadius: 6,
                        tension: 0.3,
                        datalabels: {
                            display: function(context) {
                                // 只在最后一个数据点显示标签
                                return context.dataIndex === context.dataset.data.length - 1;
                            },
                            formatter: function(value) {
                                return (value / 10000).toFixed(1) + '万';
                            },
                            color: function(context) {
                                return context.dataset.borderColor;
                            },
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            },
                            position: 'top',
                            align: 'center',
                            anchor: 'center',
                            offset: 0
                        }
                    },
                    {
                        label: '支出',
                        data: [],
                        borderColor: '#333333', // 深灰
                        backgroundColor: 'rgba(51, 51, 51, 0.6)',
                        borderWidth: 2,
                        type: 'line',
                        yAxisID: 'y',
                        pointBackgroundColor: '#333333',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        pointRadius: 4,
                        pointHoverRadius: 6,
                        tension: 0.3,
                        datalabels: {
                            display: function(context) {
                                // 只在最后一个数据点显示标签
                                return context.dataIndex === context.dataset.data.length - 1;
                            },
                            formatter: function(value) {
                                return (value / 10000).toFixed(1) + '万';
                            },
                            color: function(context) {
                                return context.dataset.borderColor;
                            },
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            },
                            position: 'top',
                            align: 'center',
                            anchor: 'center',
                            offset: 0
                        }
                    },
                    {
                        label: '结余',
                        data: [],
                        backgroundColor: '#65A5A6', // 红色
                        borderColor: '#65A5A6',
                        borderWidth: 1,
                        type: 'bar',
                        yAxisID: 'y',
                        datalabels: {
                            display: true,
                            formatter: function(value) {
                                return (value / 10000).toFixed(1) + '万';
                            },
                            color: function(context) {
                                return context.dataset.borderColor;
                            },
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            },
                            position: 'top',
                            align: 'center',
                            anchor: 'center'
                        }
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            font: {
                                family: 'Noto Sans SC',
                                weight: '300',
                                size: 14
                            },
                            boxWidth: 12,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                        titleColor: '#333',
                        bodyColor: '#333',
                        borderColor: '#ccc',
                        borderWidth: 1,
                        padding: 10,
                        boxPadding: 5,
                        usePointStyle: true,
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + (context.parsed.y / 10000).toFixed(1) + ' 万元';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: '金额 (万元)',
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        ticks: {
                            callback: function(value) {
                                return (value / 10000).toFixed(1);
                            },
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        grid: {
                            color: '#CCCCCC',
                            lineWidth: 1
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: '年份',
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        ticks: {
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        grid: {
                            color: '#CCCCCC',
                            lineWidth: 1
                        }
                    }
                }
            }
        });

        updateAllYearsChart();
        console.log('历年收支趋势图表初始化成功');
    } catch (error) {
        console.error('历年收支趋势图表初始化失败:', error);
    }
}

// 更新历年收支趋势图表
function updateAllYearsChart() {
    // 按年份分组数据
    const years = {};
    incomeExpenses.forEach(item => {
        if (!years[item.year]) {
            years[item.year] = { income: 0, expense: 0 };
        }
        if (item.type === 'income') {
            years[item.year].income += item.amount;
        } else {
            years[item.year].expense += item.amount;
        }
    });

    // 排序年份
    const sortedYears = Object.keys(years).sort();
    const incomeData = sortedYears.map(year => years[year].income);
    const expenseData = sortedYears.map(year => years[year].expense);
    const balanceData = sortedYears.map(year => years[year].income - years[year].expense);

    allYearsChart.data.labels = sortedYears;
    allYearsChart.data.datasets[0].data = incomeData;
    allYearsChart.data.datasets[1].data = expenseData;
    allYearsChart.data.datasets[2].data = balanceData;
    allYearsChart.update();
}

// 初始化历年收入分类趋势图表
function initYearlyIncomeChart() {
    try {
        const ctx = document.getElementById('yearlyIncomeChart').getContext('2d');
        yearlyIncomeChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: []
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            font: {
                                family: 'Noto Sans SC',
                                weight: '300',
                                size: 14
                            },
                            boxWidth: 12,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                        titleColor: '#333',
                        bodyColor: '#333',
                        borderColor: '#ccc',
                        borderWidth: 1,
                        padding: 10,
                        boxPadding: 5,
                        usePointStyle: true,
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + (context.parsed.y / 10000).toFixed(1) + ' 万元';
                            }
                        }
                    },
                    datalabels: {
                        display: true,
                        formatter: function(value) {
                            return (value / 10000).toFixed(1) + '万';
                        },
                        color: '#333',
                        font: {
                            family: 'Noto Sans SC',
                            weight: '400',
                            size: 12
                        },
                        position: 'top',
                        align: 'center',
                        anchor: 'center'
                    }
                },
                scales: {
                    x: {
                        stacked: true,
                        title: {
                            display: true,
                            text: '年份',
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        ticks: {
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        grid: {
                            color: '#CCCCCC',
                            lineWidth: 1
                        }
                    },
                    y: {
                        stacked: true,
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: '金额 (万元)',
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        ticks: {
                            callback: function(value) {
                                return (value / 10000).toFixed(1);
                            },
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        grid: {
                            color: '#CCCCCC',
                            lineWidth: 1
                        }
                    }
                }
            }
        });

        updateYearlyIncomeChart();
        console.log('历年收入分类趋势图表初始化成功');
    } catch (error) {
        console.error('历年收入分类趋势图表初始化失败:', error);
    }
}

// 更新历年收入分类趋势图表
function updateYearlyIncomeChart() {
    // 按年份和分类分组数据
    const years = {};
    const categories = new Set();
    
    incomeExpenses.forEach(item => {
        if (item.type === 'income') {
            if (!years[item.year]) {
                years[item.year] = {};
            }
            if (!years[item.year][item.category]) {
                years[item.year][item.category] = 0;
            }
            years[item.year][item.category] += item.amount;
            categories.add(item.category);
        }
    });

    // 排序年份
    const sortedYears = Object.keys(years).sort();
    const categoryArray = Array.from(categories);
    
    // 准备数据
    const datasets = categoryArray.map((category, index) => {
        const colors = [
            'rgba(90, 174, 243, 0.6)', // 蓝色
            'rgba(51, 51, 51, 0.6)', // 深灰
            'rgba(101, 165, 166, 0.6)', // 红色
            'rgba(214, 97, 228, 0.6)', // 紫色
            'rgba(60, 203, 19, 0.6)', // 绿色
            'rgba(255, 151, 76, 0.6)', // 橙色
            'rgba(204, 196, 244, 0.6)' // 粉紫
        ];
        
        return {
            label: category,
            data: sortedYears.map(year => years[year][category] || 0),
            backgroundColor: colors[index % colors.length],
            borderColor: colors[index % colors.length].replace('0.6', '1'),
            borderWidth: 1
        };
    });

    yearlyIncomeChart.data.labels = sortedYears;
    yearlyIncomeChart.data.datasets = datasets;
    yearlyIncomeChart.update();
}

// 初始化历年支出分类趋势图表
function initYearlyExpenseChart() {
    try {
        const ctx = document.getElementById('yearlyExpenseChart').getContext('2d');
        yearlyExpenseChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: []
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            font: {
                                family: 'Noto Sans SC',
                                weight: '300',
                                size: 14
                            },
                            boxWidth: 12,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                        titleColor: '#333',
                        bodyColor: '#333',
                        borderColor: '#ccc',
                        borderWidth: 1,
                        padding: 10,
                        boxPadding: 5,
                        usePointStyle: true,
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + (context.parsed.y / 10000).toFixed(1) + ' 万元';
                            }
                        }
                    },
                    datalabels: {
                        display: true,
                        formatter: function(value) {
                            return (value / 10000).toFixed(1) + '万';
                        },
                        color: '#333',
                        font: {
                            family: 'Noto Sans SC',
                            weight: '400',
                            size: 12
                        },
                        position: 'top',
                        align: 'center',
                        anchor: 'center'
                    }
                },
                scales: {
                    x: {
                        stacked: true,
                        title: {
                            display: true,
                            text: '年份',
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        ticks: {
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        grid: {
                            color: '#CCCCCC',
                            lineWidth: 1
                        }
                    },
                    y: {
                        stacked: true,
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: '金额 (万元)',
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        ticks: {
                            callback: function(value) {
                                return (value / 10000).toFixed(1);
                            },
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        grid: {
                            color: '#CCCCCC',
                            lineWidth: 1
                        }
                    }
                }
            }
        });

        updateYearlyExpenseChart();
        console.log('历年支出分类趋势图表初始化成功');
    } catch (error) {
        console.error('历年支出分类趋势图表初始化失败:', error);
    }
}

// 更新历年支出分类趋势图表
function updateYearlyExpenseChart() {
    // 按年份和分类分组数据
    const years = {};
    const categories = new Set();
    
    incomeExpenses.forEach(item => {
        if (item.type === 'expense') {
            if (!years[item.year]) {
                years[item.year] = {};
            }
            if (!years[item.year][item.category]) {
                years[item.year][item.category] = 0;
            }
            years[item.year][item.category] += item.amount;
            categories.add(item.category);
        }
    });

    // 排序年份
    const sortedYears = Object.keys(years).sort();
    const categoryArray = Array.from(categories);
    
    // 准备数据
    const datasets = categoryArray.map((category, index) => {
        const colors = [
            'rgba(90, 174, 243, 0.6)', // 蓝色
            'rgba(51, 51, 51, 0.6)', // 深灰
            'rgba(101, 165, 166, 0.6)', // 红色
            'rgba(214, 97, 228, 0.6)', // 紫色
            'rgba(60, 203, 19, 0.6)', // 绿色
            'rgba(255, 151, 76, 0.6)', // 橙色
            'rgba(204, 196, 244, 0.6)' // 粉紫
        ];
        
        return {
            label: category,
            data: sortedYears.map(year => years[year][category] || 0),
            backgroundColor: colors[index % colors.length],
            borderColor: colors[index % colors.length].replace('0.6', '1'),
            borderWidth: 1
        };
    });

    yearlyExpenseChart.data.labels = sortedYears;
    yearlyExpenseChart.data.datasets = datasets;
    yearlyExpenseChart.update();
}

// 编辑资产
function editAsset(id) {
    const asset = assets.find(asset => asset.id === id);
    if (asset) {
        currentEditAssetId = id;
        document.getElementById('platformName').value = asset.platformName;
        document.getElementById('productName').value = asset.productName;
        document.getElementById('productShortName').value = asset.productShortName || '';
        document.getElementById('assetAmount').value = asset.amount;
        document.getElementById('assetCategory').value = asset.category;
        document.getElementById('assetDate').value = asset.date;
        document.getElementById('assetType').value = asset.type;
        document.getElementById('assetDescription').value = asset.description || '';
        document.getElementById('assetFormContainer').style.display = 'block';
        // 自动滚动到表单位置
        document.getElementById('assetFormContainer').scrollIntoView({ behavior: 'smooth' });
    }
}

// 初始化首页标题和副标题
function initHeader() {
    document.getElementById('headerTitle').textContent = headerConfig.title;
    document.getElementById('headerSubtitle').textContent = headerConfig.subtitle;
}

// 保存首页标题和副标题
function saveHeader() {
    headerConfig.title = document.getElementById('headerTitle').textContent;
    headerConfig.subtitle = document.getElementById('headerSubtitle').textContent;
    localStorage.setItem('headerConfig', JSON.stringify(headerConfig));
    alert('保存成功！');
}

// 存款数据存储
let deposits = JSON.parse(localStorage.getItem('deposits')) || [];
let depositCategories = JSON.parse(localStorage.getItem('depositCategories')) || [
    { name: '定期存款', color: 'rgb(0, 105, 92)' },
    { name: '可质押定期存单', color: 'rgb(44, 87, 176)' },
    { name: '智能存款', color: 'rgb(34, 139, 34)' }
];
let depositTitle = localStorage.getItem('depositTitle') || '我的银行存款记录';
let deposit12MonthsChart = null;
let depositYearsChart = null;
let currentEditDepositId = null;
let depositSortOrder = {
    startDate: 'asc',
    endDate: 'asc'
};

// 保存存款数据
function saveDeposits() {
    localStorage.setItem('deposits', JSON.stringify(deposits));
}

// 保存存款分类
function saveDepositCategories() {
    localStorage.setItem('depositCategories', JSON.stringify(depositCategories));
}

// 切换存款分类管理模态框
function toggleDepositCategoryModal() {
    const modal = document.getElementById('depositCategoryModal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
    if (modal.style.display === 'block') {
        renderDepositCategoryList();
    }
}

// 渲染存款分类列表
function renderDepositCategoryList() {
    const depositCategoryList = document.getElementById('depositCategoryList');
    depositCategoryList.innerHTML = '';

    depositCategories.forEach((category, index) => {
        // 处理字符串类型的分类
        if (typeof category === 'string') {
            const categoryName = category;
            // 使用自动配色函数
            const colors = getCategoryColor(categoryName);
            const bgColor = colors.bgColor;
            const textColor = colors.textColor;
            
            const categoryItem = document.createElement('div');
            categoryItem.className = 'category-item';
            categoryItem.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="background-color: ${bgColor}; color: ${textColor}; padding: 4px 12px; border-radius: 20px;">${categoryName}</span>
                    <input type="color" value="${bgColor}" onchange="updateDepositCategoryColor(${index}, this.value, 'bgColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
                    <input type="color" value="${textColor}" onchange="updateDepositCategoryColor(${index}, this.value, 'textColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
                </div>
                <button class="delete-category" onclick="deleteDepositCategory(${index})"><i class="fas fa-trash"></i></button>
            `;
            depositCategoryList.appendChild(categoryItem);
        } else {
            // 处理对象类型的分类
            let bgColor = category.bgColor || category.color || '#3498db';
            let textColor = category.textColor || 'white';
            
            // 使用用户要求的特定颜色
            if (category.name === '定期存款') {
                bgColor = 'rgb(224, 242, 241)'; // 背景色
                textColor = 'rgb(0, 105, 92)'; // 文本颜色
            } else if (category.name === '可质押定期存单') {
                bgColor = 'rgb(227, 234, 245)'; // 背景色
                textColor = 'rgb(44, 87, 176)'; // 文本颜色
            } else if (category.name === '智能存款') {
                bgColor = 'rgb(229, 246, 233)'; // 背景色
                textColor = 'rgb(34, 139, 34)'; // 文本颜色
            }
            
            const categoryItem = document.createElement('div');
            categoryItem.className = 'category-item';
            categoryItem.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="background-color: ${bgColor}; color: ${textColor}; padding: 4px 12px; border-radius: 20px;">${category.name}</span>
                    <input type="color" value="${bgColor}" onchange="updateDepositCategoryColor(${index}, this.value, 'bgColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
                    <input type="color" value="${textColor}" onchange="updateDepositCategoryColor(${index}, this.value, 'textColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
                </div>
                <button class="delete-category" onclick="deleteDepositCategory(${index})"><i class="fas fa-trash"></i></button>
            `;
            depositCategoryList.appendChild(categoryItem);
        }
    });
}

// 添加存款分类
function addDepositCategory() {
    const newCategory = document.getElementById('newDepositCategory').value.trim();
    if (newCategory && !depositCategories.some(cat => cat.name === newCategory)) {
        // 使用自动配色函数
        const colors = getCategoryColor(newCategory);
        depositCategories.push({ name: newCategory, color: colors.textColor, bgColor: colors.bgColor, textColor: colors.textColor });
        saveDepositCategories();
        renderDepositCategoryList();
        updateDepositCategorySelect();
        document.getElementById('newDepositCategory').value = '';
    }
}

// 删除存款分类
function deleteDepositCategory(index) {
    depositCategories.splice(index, 1);
    saveDepositCategories();
    renderDepositCategoryList();
    updateDepositCategorySelect();
    renderDepositsTable();
}

// 更新存款分类颜色
function updateDepositCategoryColor(index, color, colorType) {
    if (typeof depositCategories[index] === 'string') {
        // 转换旧格式为新格式
        const categoryName = depositCategories[index];
        const colors = getCategoryColor(categoryName);
        depositCategories[index] = { name: categoryName, color: colors.textColor, bgColor: colors.bgColor, textColor: colors.textColor };
    }
    
    if (colorType === 'bgColor') {
        depositCategories[index].bgColor = color;
    } else if (colorType === 'textColor') {
        depositCategories[index].textColor = color;
        depositCategories[index].color = color; // 保持向后兼容
    } else {
        depositCategories[index].color = color;
        depositCategories[index].textColor = color; // 保持向后兼容
    }
    saveDepositCategories();
    renderDepositCategoryList();
    renderDepositsTable();
}

// 保存存款标题
function saveDepositTitle(title) {
    depositTitle = title;
    localStorage.setItem('depositTitle', title);
}

// 计算到期日
function calculateEndDate(startDate, duration, unit) {
    const date = new Date(startDate);
    if (unit === 'year') {
        date.setFullYear(date.getFullYear() + duration);
    } else if (unit === 'month') {
        date.setMonth(date.getMonth() + duration);
    }
    return date.toISOString().split('T')[0];
}

// 计算预计总利息
function calculateTotalInterest(principal, interestRate, duration, unit) {
    // 简单利息计算
    const years = unit === 'year' ? duration : duration / 12;
    return principal * (interestRate / 100) * years;
}

// 计算当前收益
function calculateCurrentInterest(principal, interestRate, startDate) {
    const start = new Date(startDate);
    const now = new Date();
    const daysPassed = (now - start) / (1000 * 60 * 60 * 24);
    const yearsPassed = daysPassed / 365;
    return principal * (interestRate / 100) * yearsPassed;
}

// 计算剩余天数
function calculateRemainingDays(endDate) {
    const end = new Date(endDate);
    const now = new Date();
    const diffTime = end - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
}

// 切换存款表单显示
function toggleDepositForm() {
    const formContainer = document.getElementById('depositFormContainer');
    if (formContainer.style.display === 'block') {
        formContainer.style.display = 'none';
        document.getElementById('depositForm').reset();
        currentEditDepositId = null;
    } else {
        formContainer.style.display = 'block';
    }
}

// 切换存款分类管理表单显示
function toggleDepositCategoriesForm() {
    const formContainer = document.getElementById('depositCategoriesFormContainer');
    if (formContainer.style.display === 'block') {
        formContainer.style.display = 'none';
    } else {
        formContainer.style.display = 'block';
        renderDepositCategoriesList();
    }
}

// 更新存款分类选择框
function updateDepositCategorySelect() {
    const select = document.getElementById('depositCategory');
    select.innerHTML = '';
    depositCategories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.name;
        option.textContent = category.name;
        select.appendChild(option);
    });
}

// 计算存款相关值
function calculateDepositValues() {
    const principal = parseFloat(document.getElementById('depositPrincipal').value) || 0;
    const interestRate = parseFloat(document.getElementById('depositInterestRate').value) || 0;
    const duration = parseFloat(document.getElementById('depositDuration').value) || 0;
    const durationUnit = document.getElementById('depositDurationUnit').value;
    const startDate = document.getElementById('depositStartDate').value;

    if (principal && interestRate && duration && startDate) {
        // 计算到期日
        const endDate = calculateEndDate(startDate, duration, durationUnit);
        document.getElementById('depositEndDate').value = endDate;

        // 计算预计总利息
        const totalInterest = calculateTotalInterest(principal, interestRate, duration, durationUnit);
        document.getElementById('depositTotalInterest').value = totalInterest.toFixed(2);

        // 计算本息合计
        const totalAmount = principal + totalInterest;
        document.getElementById('depositTotalAmount').value = totalAmount.toFixed(2);

        // 计算当前收益
        const currentInterest = calculateCurrentInterest(principal, interestRate, startDate);
        document.getElementById('depositCurrentInterest').value = currentInterest.toFixed(2);
    }
}

// 添加存款
function addDeposit() {
    const id = currentEditDepositId || Date.now().toString();
    const bankName = document.getElementById('depositBankName').value;
    const category = document.getElementById('depositCategory').value;
    const principal = parseFloat(document.getElementById('depositPrincipal').value);
    const interestRate = parseFloat(document.getElementById('depositInterestRate').value);
    const duration = parseFloat(document.getElementById('depositDuration').value);
    const durationUnit = document.getElementById('depositDurationUnit').value;
    const startDate = document.getElementById('depositStartDate').value;
    const endDate = document.getElementById('depositEndDate').value;
    const totalInterest = parseFloat(document.getElementById('depositTotalInterest').value);
    const totalAmount = parseFloat(document.getElementById('depositTotalAmount').value);
    const currentInterest = parseFloat(document.getElementById('depositCurrentInterest').value);
    const description = document.getElementById('depositDescription').value;

    const deposit = {
        id,
        bankName,
        category,
        principal,
        interestRate,
        duration,
        durationUnit,
        startDate,
        endDate,
        totalInterest,
        totalAmount,
        currentInterest,
        description,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    if (currentEditDepositId) {
        // 编辑现有存款
        const depositIndex = deposits.findIndex(d => d.id === currentEditDepositId);
        if (depositIndex !== -1) {
            deposits[depositIndex] = deposit;
        }
        currentEditDepositId = null;
    } else {
        // 添加新存款
        deposits.push(deposit);
    }

    saveDeposits();
    renderDepositTable();
    updateDepositStats();
    updateDepositCharts();
    document.getElementById('depositFormContainer').style.display = 'none';
    document.getElementById('depositForm').reset();
    
    // 同步存款到期到代办事项
    syncDepositTodos();
}

// 编辑存款
function editDeposit(id) {
    const deposit = deposits.find(d => d.id === id);
    if (deposit) {
        currentEditDepositId = id;
        document.getElementById('depositBankName').value = deposit.bankName;
        document.getElementById('depositCategory').value = deposit.category;
        document.getElementById('depositPrincipal').value = deposit.principal;
        document.getElementById('depositInterestRate').value = deposit.interestRate;
        document.getElementById('depositDuration').value = deposit.duration;
        document.getElementById('depositDurationUnit').value = deposit.durationUnit;
        document.getElementById('depositStartDate').value = deposit.startDate;
        document.getElementById('depositEndDate').value = deposit.endDate;
        document.getElementById('depositTotalInterest').value = deposit.totalInterest;
        document.getElementById('depositTotalAmount').value = deposit.totalAmount;
        document.getElementById('depositCurrentInterest').value = deposit.currentInterest;
        document.getElementById('depositDescription').value = deposit.description;
        document.getElementById('depositFormContainer').style.display = 'block';
    }
}

// 删除存款
function deleteDeposit(id) {
    if (confirm('确定要删除这条存款记录吗？')) {
        deposits = deposits.filter(d => d.id !== id);
        saveDeposits();
        renderDepositTable();
        updateDepositStats();
        updateDepositCharts();
    }
}



// 渲染存款表格
function renderDepositTable() {
    const depositTableBody = document.getElementById('depositTableBody');
    depositTableBody.innerHTML = '';

    if (deposits.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = '<td colspan="15" style="text-align: center;">暂无存款记录</td>';
        depositTableBody.appendChild(emptyRow);
        return;
    }

    deposits.forEach((deposit, index) => {
        const remainingDays = calculateRemainingDays(deposit.endDate);
        const categoryObj = depositCategories.find(cat => cat.name === deposit.category);
        let bgColor = categoryObj ? categoryObj.color : getCategoryColor(deposit.category);
        let textColor = 'white';
        
        // 使用用户要求的特定颜色
        if (deposit.category === '定期存款') {
            bgColor = 'rgb(224, 242, 241)'; // 背景色
            textColor = 'rgb(0, 105, 92)'; // 文本颜色
        } else if (deposit.category === '可质押定期存单') {
            bgColor = 'rgb(227, 234, 245)'; // 背景色
            textColor = 'rgb(44, 87, 176)'; // 文本颜色
        } else if (deposit.category === '智能存款') {
            bgColor = 'rgb(229, 246, 233)'; // 背景色
            textColor = 'rgb(34, 139, 34)'; // 文本颜色
        }
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td class="editable" data-field="bankName" data-id="${deposit.id}">${deposit.bankName}</td>
            <td class="editable" data-field="category" data-id="${deposit.id}"><span class="category-tag" style="background-color: ${bgColor}; color: ${textColor}">${deposit.category}</span></td>
            <td class="editable" data-field="principal" data-id="${deposit.id}">¥${(deposit.principal / 10000).toFixed(1)}万</td>
            <td class="editable" data-field="interestRate" data-id="${deposit.id}">${deposit.interestRate}%</td>
            <td class="editable" data-field="duration" data-id="${deposit.id}">${deposit.duration}</td>
            <td class="editable" data-field="durationUnit" data-id="${deposit.id}">${deposit.durationUnit === 'year' ? '年' : '月'}</td>
            <td class="editable" data-field="startDate" data-id="${deposit.id}">${deposit.startDate}</td>
            <td>${deposit.endDate}</td>
            <td>${remainingDays}天</td>
            <td>${(deposit.totalInterest / 10000).toFixed(1)}万</td>
            <td>${(deposit.totalAmount / 10000).toFixed(1)}万</td>
            <td>${(deposit.currentInterest / 10000).toFixed(2)}万</td>
            <td class="editable" data-field="description" data-id="${deposit.id}">${deposit.description || '-'}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn" onclick="editDeposit('${deposit.id}')">✏️</button>
                    <button class="action-btn" onclick="deleteDeposit('${deposit.id}')">🗑️</button>
                </div>
            </td>
        `;
        depositTableBody.appendChild(row);
    });

    // 添加内联编辑事件监听器
    addInlineEditListeners();
}

// 切换操作菜单显示/隐藏
function toggleActionMenu(button) {
    console.log('toggleActionMenu called');
    const actionMenu = button.nextElementSibling;
    console.log('Action menu element:', actionMenu);
    console.log('Current display style:', actionMenu.style.display);
    
    // 关闭所有其他打开的菜单
    document.querySelectorAll('.action-menu').forEach(menu => {
        if (menu !== actionMenu) {
            menu.style.display = 'none';
        }
    });
    
    // 切换当前菜单
    actionMenu.style.display = actionMenu.style.display === 'block' ? 'none' : 'block';
    console.log('New display style:', actionMenu.style.display);
    
    // 点击其他地方关闭菜单
    document.addEventListener('click', function closeMenu(e) {
        if (!button.contains(e.target) && !actionMenu.contains(e.target)) {
            actionMenu.style.display = 'none';
            document.removeEventListener('click', closeMenu);
        }
    });
}

// 添加内联编辑事件监听器
function addInlineEditListeners() {
    const editableCells = document.querySelectorAll('.editable');
    editableCells.forEach(cell => {
        cell.addEventListener('click', function() {
            const field = this.dataset.field;
            const id = this.dataset.id;
            const currentValue = this.textContent;
            
            if (field === 'principal') {
                // 处理金额字段
                const value = parseFloat(currentValue.replace(/[^0-9.]/g, '')) * 10000;
                this.innerHTML = `<input type="number" step="0.01" value="${value}" class="inline-input">`;
            } else if (field === 'interestRate') {
                // 处理利率字段
                const value = parseFloat(currentValue.replace(/[^0-9.]/g, ''));
                this.innerHTML = `<input type="number" step="0.01" value="${value}" class="inline-input">`;
            } else if (field === 'duration') {
                // 处理时数字段
                const value = parseFloat(currentValue);
                this.innerHTML = `<input type="number" step="1" value="${value}" class="inline-input">`;
            } else if (field === 'durationUnit') {
                // 处理单位字段
                const value = currentValue === '年' ? 'year' : 'month';
                this.innerHTML = `
                    <select class="inline-input">
                        <option value="year" ${value === 'year' ? 'selected' : ''}>年</option>
                        <option value="month" ${value === 'month' ? 'selected' : ''}>月</option>
                    </select>
                `;
            } else if (field === 'startDate') {
                // 处理日期字段
                this.innerHTML = `<input type="date" value="${currentValue}" class="inline-input">`;
            } else if (field === 'category') {
                // 处理分类字段
                this.innerHTML = `
                    <select class="inline-input">
                        ${depositCategories.map(cat => {
                            const catName = typeof cat === 'object' ? cat.name : cat;
                            return `<option value="${catName}" ${catName === currentValue ? 'selected' : ''}>${catName}</option>`;
                        }).join('')}
                    </select>
                `;
            } else {
                // 处理文本字段
                this.innerHTML = `<input type="text" value="${currentValue}" class="inline-input">`;
            }
            
            const input = this.querySelector('.inline-input');
            input.focus();
            
            // 失去焦点时保存
            input.addEventListener('blur', function() {
                saveInlineEdit(id, field, this.value);
            });
            
            // 按Enter键保存
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    saveInlineEdit(id, field, this.value);
                }
            });
        });
    });
}

// 保存内联编辑
function saveInlineEdit(id, field, value) {
    const depositIndex = deposits.findIndex(d => d.id === id);
    if (depositIndex !== -1) {
        let processedValue = value;
        
        if (field === 'principal') {
            processedValue = parseFloat(value) || 0;
        } else if (field === 'interestRate') {
            processedValue = parseFloat(value) || 0;
        } else if (field === 'duration') {
            processedValue = parseFloat(value) || 0;
        }
        
        deposits[depositIndex][field] = processedValue;
        
        // 重新计算相关值
        const deposit = deposits[depositIndex];
        deposit.endDate = calculateEndDate(deposit.startDate, deposit.duration, deposit.durationUnit);
        deposit.totalInterest = calculateTotalInterest(deposit.principal, deposit.interestRate, deposit.duration, deposit.durationUnit);
        deposit.totalAmount = deposit.principal + deposit.totalInterest;
        deposit.currentInterest = calculateCurrentInterest(deposit.principal, deposit.interestRate, deposit.startDate);
        deposit.updatedAt = new Date().toISOString();
        
        saveDeposits();
        renderDepositTable();
        updateDepositStats();
        updateDepositCharts();
    }
}

// 排序存款
function sortDeposits(field) {
    // 切换排序顺序
    depositSortOrder[field] = depositSortOrder[field] === 'asc' ? 'desc' : 'asc';

    // 排序存款
    deposits.sort((a, b) => {
        if (depositSortOrder[field] === 'asc') {
            return new Date(a[field]) - new Date(b[field]);
        } else {
            return new Date(b[field]) - new Date(a[field]);
        }
    });

    // 重新渲染表格
    renderDepositTable();
}

// 更新存款统计
function updateDepositStats() {
    const totalPrincipal = deposits.reduce((sum, deposit) => sum + deposit.principal, 0);
    const totalInterest = deposits.reduce((sum, deposit) => sum + deposit.totalInterest, 0);
    const totalAmount = deposits.reduce((sum, deposit) => sum + deposit.totalAmount, 0);
    const totalCurrentInterest = deposits.reduce((sum, deposit) => sum + deposit.currentInterest, 0);

    const depositStats = document.getElementById('depositStats');
    depositStats.innerHTML = `
        <div class="overview-card">
            <span class="label">总本金</span>
            <span class="value">¥${(totalPrincipal / 10000).toFixed(1)}万</span>
        </div>
        <div class="overview-card">
            <span class="label">总利息</span>
            <span class="value">¥${(totalInterest / 10000).toFixed(1)}万</span>
        </div>
        <div class="overview-card">
            <span class="label">本息合计</span>
            <span class="value">¥${(totalAmount / 10000).toFixed(1)}万</span>
        </div>
        <div class="overview-card">
            <span class="label">当前总收益</span>
            <span class="value">¥${(totalCurrentInterest / 10000).toFixed(1)}万</span>
        </div>
    `;
}

// 初始化存款12个月分布图表
function initDeposit12MonthsChart() {
    try {
        const ctx = document.getElementById('deposit12MonthsChart').getContext('2d');
        deposit12MonthsChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: '到期金额',
                    data: [],
                    backgroundColor: 'rgba(90, 174, 243, 0.6)', // 蓝色
                    borderColor: '#5AAEF3',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            font: {
                                family: 'Noto Sans SC',
                                weight: '300',
                                size: 14
                            },
                            boxWidth: 12,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                        titleColor: '#333',
                        bodyColor: '#333',
                        borderColor: '#ccc',
                        borderWidth: 1,
                        padding: 10,
                        boxPadding: 5,
                        usePointStyle: true,
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + (context.parsed.y / 10000).toFixed(1) + ' 万元';
                            }
                        }
                    },
                    datalabels: {
                        display: true,
                        formatter: function(value) {
                            return (value / 10000).toFixed(1) + '万';
                        },
                        color: '#333',
                        font: {
                            family: 'Noto Sans SC',
                            weight: '400',
                            size: 12
                        },
                        position: 'top',
                        align: 'center',
                        anchor: 'center'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: '金额 (万元)',
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        ticks: {
                            callback: function(value) {
                                return (value / 10000).toFixed(1);
                            },
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        grid: {
                            color: '#CCCCCC',
                            lineWidth: 1
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: '月份',
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        ticks: {
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        grid: {
                            color: '#CCCCCC',
                            lineWidth: 1
                        }
                    }
                }
            }
        });

        updateDepositCharts();
        console.log('存款12个月分布图表初始化成功');
    } catch (error) {
        console.error('存款12个月分布图表初始化失败:', error);
    }
}

// 初始化存款年度分布图表
function initDepositYearsChart() {
    try {
        const ctx = document.getElementById('depositYearsChart').getContext('2d');
        depositYearsChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: '到期金额',
                    data: [],
                    backgroundColor: 'rgba(51, 51, 51, 0.6)', // 深灰
                    borderColor: '#333333',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            font: {
                                family: 'Noto Sans SC',
                                weight: '300',
                                size: 14
                            },
                            boxWidth: 12,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                        titleColor: '#333',
                        bodyColor: '#333',
                        borderColor: '#ccc',
                        borderWidth: 1,
                        padding: 10,
                        boxPadding: 5,
                        usePointStyle: true,
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + (context.parsed.y / 10000).toFixed(1) + ' 万元';
                            }
                        }
                    },
                    datalabels: {
                        display: true,
                        formatter: function(value) {
                            return (value / 10000).toFixed(1) + '万';
                        },
                        color: '#333',
                        font: {
                            family: 'Noto Sans SC',
                            weight: '400',
                            size: 12
                        },
                        position: 'top',
                        align: 'center',
                        anchor: 'center'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: '金额 (万元)',
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        ticks: {
                            callback: function(value) {
                                return (value / 10000).toFixed(1);
                            },
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        grid: {
                            color: '#CCCCCC',
                            lineWidth: 1
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: '年份',
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        ticks: {
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        grid: {
                            color: '#CCCCCC',
                            lineWidth: 1
                        }
                    }
                }
            }
        });

        updateDepositCharts();
        console.log('存款年度分布图表初始化成功');
    } catch (error) {
        console.error('存款年度分布图表初始化失败:', error);
    }
}

// 更新存款图表
function updateDepositCharts() {
    // 更新12个月分布图表
    if (deposit12MonthsChart) {
        const next12Months = [];
        const next12MonthsData = [];
        const now = new Date();

        // 生成未来12个月的标签
        for (let i = 0; i < 12; i++) {
            const monthDate = new Date(now.getFullYear(), now.getMonth() + i, 1);
            const monthLabel = monthDate.toLocaleString('zh-CN', { month: 'short' });
            next12Months.push(monthLabel);
            next12MonthsData.push(0);
        }

        // 计算每个月的到期金额
        deposits.forEach(deposit => {
            const endDate = new Date(deposit.endDate);
            const endMonth = endDate.getMonth();
            const endYear = endDate.getFullYear();
            const nowMonth = now.getMonth();
            const nowYear = now.getFullYear();

            // 检查是否在未来12个月内
            const monthsDiff = (endYear - nowYear) * 12 + (endMonth - nowMonth);
            if (monthsDiff >= 0 && monthsDiff < 12) {
                next12MonthsData[monthsDiff] += deposit.totalAmount;
            }
        });

        deposit12MonthsChart.data.labels = next12Months;
        deposit12MonthsChart.data.datasets[0].data = next12MonthsData;
        deposit12MonthsChart.update();
    }

    // 更新年度分布图表
    if (depositYearsChart) {
        const yearsMap = new Map();
        const now = new Date();

        // 计算未来5年的到期金额
        for (let i = 0; i < 5; i++) {
            const year = now.getFullYear() + i;
            yearsMap.set(year, 0);
        }

        // 计算每年的到期金额
        deposits.forEach(deposit => {
            const endDate = new Date(deposit.endDate);
            const endYear = endDate.getFullYear();
            const nowYear = now.getFullYear();

            // 检查是否在未来5年内
            if (endYear >= nowYear && endYear < nowYear + 5) {
                yearsMap.set(endYear, yearsMap.get(endYear) + deposit.totalAmount);
            }
        });

        const years = Array.from(yearsMap.keys());
        const yearsData = Array.from(yearsMap.values());

        depositYearsChart.data.labels = years;
        depositYearsChart.data.datasets[0].data = yearsData;
        depositYearsChart.update();
    }
}

// 下载存款模板
function downloadDepositTemplate() {
    const ws = XLSX.utils.json_to_sheet([
        {
            '银行名称': '中国银行',
            '存款分类': '定期',
            '本金': 100000,
            '年利率': 1.75,
            '时长': 1,
            '时长单位': 'year',
            '起息日': '2026-01-01'
        }
    ]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '存款模板');
    XLSX.writeFile(wb, '存款模板.xlsx');
}

// 导入存款数据
function importDeposits() {
    const importType = prompt('请选择导入方式:\n1. 覆盖原有数据\n2. 追加数据\n\n输入数字 1 或 2');
    if (!importType || (importType !== '1' && importType !== '2')) {
        return;
    }

    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.xlsx, .xls';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const data = new Uint8Array(e.target.result);
                    const workbook = XLSX.read(data, { type: 'array' });
                    const firstSheetName = workbook.SheetNames[0];
                    const worksheet = workbook.Sheets[firstSheetName];
                    const jsonData = XLSX.utils.sheet_to_json(worksheet);

                    // 处理导入的数据
                    const importedDeposits = jsonData.map(item => {
                        // 处理Excel日期格式（序列号）
                        let startDate = item['起息日'] || new Date().toISOString().split('T')[0];
                        if (typeof startDate === 'number') {
                            // Excel日期序列号转换为JavaScript日期
                            const excelDate = startDate;
                            const date = new Date((excelDate - 25569) * 86400 * 1000);
                            startDate = date.toISOString().split('T')[0];
                        } else if (typeof startDate === 'string' && !isNaN(startDate)) {
                            // 字符串形式的数字日期
                            const excelDate = parseFloat(startDate);
                            const date = new Date((excelDate - 25569) * 86400 * 1000);
                            startDate = date.toISOString().split('T')[0];
                        }

                        const principal = parseFloat(item['本金']) || 0;
                        const interestRate = parseFloat(item['年利率']) || 0;
                        const duration = parseFloat(item['时长']) || 0;
                        const durationUnit = item['时长单位'] || item['单位'] || 'year';

                        // 计算相关值
                        const endDate = calculateEndDate(startDate, duration, durationUnit);
                        const totalInterest = calculateTotalInterest(principal, interestRate, duration, durationUnit);
                        const totalAmount = principal + totalInterest;
                        const currentInterest = calculateCurrentInterest(principal, interestRate, startDate);

                        return {
                            id: Date.now().toString() + Math.random().toString(),
                            bankName: item['银行名称'] || '',
                            category: item['存款分类'] || '定期',
                            principal: principal,
                            interestRate: interestRate,
                            duration: duration,
                            durationUnit: durationUnit,
                            startDate: startDate,
                            endDate: endDate,
                            totalInterest: totalInterest,
                            totalAmount: totalAmount,
                            currentInterest: currentInterest,
                            description: item['备注'] || '',
                            createdAt: new Date().toISOString(),
                            updatedAt: new Date().toISOString()
                        };
                    });

                    // 自动添加新的分类
                    importedDeposits.forEach(deposit => {
                        if (deposit.category && !depositCategories.some(cat => cat.name === deposit.category)) {
                            let categoryColor = getCategoryColor(deposit.category);
                            // 使用用户要求的特定颜色
                            if (deposit.category === '定期存款') {
                                categoryColor = 'rgb(0, 105, 92)'; // 文本颜色
                            } else if (deposit.category === '可质押定期存单') {
                                categoryColor = 'rgb(44, 87, 176)'; // 文本颜色
                            } else if (deposit.category === '智能存款') {
                                categoryColor = 'rgb(34, 139, 34)'; // 文本颜色
                            }
                            depositCategories.push({ name: deposit.category, color: categoryColor });
                        }
                    });

                    // 保存导入的数据
                    if (importType === '1') {
                        // 覆盖原有数据
                        deposits = importedDeposits;
                    } else {
                        // 追加数据
                        deposits = [...deposits, ...importedDeposits];
                    }

                    saveDeposits();
                    saveDepositCategories();
                    renderDepositTable();
                    updateDepositStats();
                    updateDepositCharts();
                    alert('导入成功！');
                } catch (error) {
                    console.error('导入失败:', error);
                    alert('导入失败，请检查文件格式是否正确。');
                }
            };
            reader.readAsArrayBuffer(file);
        }
    };
    input.click();
}

// 导出存款数据
function exportDeposits() {
    const exportData = deposits.map(deposit => ({
        '银行名称': deposit.bankName,
        '存款分类': deposit.category,
        '本金': deposit.principal,
        '年利率': deposit.interestRate,
        '时长': deposit.duration,
        '时长单位': deposit.durationUnit,
        '起息日': deposit.startDate,
        '到期日': deposit.endDate,
        '预计总利息': deposit.totalInterest,
        '本息合计': deposit.totalAmount,
        '当前收益': deposit.currentInterest,
        '备注': deposit.description
    }));

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '存款明细');
    
    // 添加当天日期到文件名
    const today = new Date().toISOString().split('T')[0];
    XLSX.writeFile(wb, `存款明细_${today}.xlsx`);
}

// 投资收益数据存储
let investments = JSON.parse(localStorage.getItem('investments')) || [
    { id: '1', platform: '支付宝', category: '基金', year: 2021, amount: 24000, description: '年度收益', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '2', platform: '银行', category: '存款理财', year: 2021, amount: 1000, description: '年度收益', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
];
let investmentCategories = JSON.parse(localStorage.getItem('investmentCategories'));
if (!investmentCategories) {
    investmentCategories = [
        { name: '股票基金', color: 'rgb(0, 105, 92)', bgColor: 'rgb(224, 242, 241)', textColor: 'rgb(0, 105, 92)' },
        { name: '存款理财', color: 'rgb(44, 87, 176)', bgColor: 'rgb(227, 234, 245)', textColor: 'rgb(44, 87, 176)' },
        { name: 'P2P', color: 'rgb(34, 139, 34)', bgColor: 'rgb(229, 246, 233)', textColor: 'rgb(34, 139, 34)' }
    ];
    localStorage.setItem('investmentCategories', JSON.stringify(investmentCategories));
} else {
    // 确保现有对象包含bgColor和textColor
    investmentCategories = investmentCategories.map(category => {
        let bgColor, textColor;
        const categoryName = category.name || category;
        // 设置默认颜色
        if (categoryName === '股票基金') {
            bgColor = 'rgb(224, 242, 241)';
            textColor = 'rgb(0, 105, 92)';
        } else if (categoryName === '存款理财') {
            bgColor = 'rgb(227, 234, 245)';
            textColor = 'rgb(44, 87, 176)';
        } else if (categoryName === 'P2P') {
            bgColor = 'rgb(229, 246, 233)';
            textColor = 'rgb(34, 139, 34)';
        } else if (typeof category === 'string') {
            const color = getCategoryColor(category);
            bgColor = color;
            textColor = 'white';
        } else {
            bgColor = category.bgColor || category.color || getCategoryColor(categoryName);
            textColor = category.textColor || 'white';
        }
        return {
            name: categoryName,
            color: textColor,
            bgColor: bgColor,
            textColor: textColor
        };
    });
    localStorage.setItem('investmentCategories', JSON.stringify(investmentCategories));
}
let investmentTrendChart = null;
let currentEditInvestmentId = null;

// 保存投资收益数据
function saveInvestments() {
    localStorage.setItem('investments', JSON.stringify(investments));
}

// 保存投资分类
function saveInvestmentCategories() {
    localStorage.setItem('investmentCategories', JSON.stringify(investmentCategories));
}

// 切换投资收益表单显示
function toggleInvestmentForm() {
    const formContainer = document.getElementById('investmentFormContainer');
    if (formContainer.style.display === 'block') {
        formContainer.style.display = 'none';
        document.getElementById('investmentForm').reset();
        currentEditInvestmentId = null;
    } else {
        formContainer.style.display = 'block';
    }
}

// 切换投资分类管理表单显示
function toggleInvestmentCategoriesForm() {
    const formContainer = document.getElementById('investmentCategoriesFormContainer');
    if (formContainer.style.display === 'block') {
        formContainer.style.display = 'none';
    } else {
        formContainer.style.display = 'block';
        renderInvestmentCategoriesList();
    }
}

// 添加投资分类
function addInvestmentCategory() {
    const newCategory = document.getElementById('investmentNewCategory').value.trim();
    if (newCategory && !investmentCategories.some(cat => cat.name === newCategory || cat === newCategory)) {
        // 使用自动配色函数
        const colors = getCategoryColor(newCategory);
        investmentCategories.push({ name: newCategory, color: colors.textColor, bgColor: colors.bgColor, textColor: colors.textColor });
        saveInvestmentCategories();
        renderInvestmentCategoriesList();
        updateInvestmentCategorySelect();
        document.getElementById('investmentNewCategory').value = '';
    }
}

// 更新投资分类颜色
function updateInvestmentCategoryColor(index, color, colorType) {
    if (typeof investmentCategories[index] === 'string') {
        // 转换旧格式为新格式
        const categoryName = investmentCategories[index];
        const bgColor = getCategoryColor(categoryName);
        investmentCategories[index] = { name: categoryName, color: bgColor, bgColor: bgColor, textColor: 'white' };
    }
    
    if (colorType === 'bgColor') {
        investmentCategories[index].bgColor = color;
        investmentCategories[index].color = color; // 保持向后兼容
    } else if (colorType === 'textColor') {
        investmentCategories[index].textColor = color;
    } else {
        investmentCategories[index].color = color;
        investmentCategories[index].bgColor = color; // 保持向后兼容
    }
    saveInvestmentCategories();
    renderInvestmentCategoriesList();
}

// 渲染投资分类列表
function renderInvestmentCategoriesList() {
    const categoriesList = document.getElementById('investmentCategoriesList');
    categoriesList.innerHTML = '';
    investmentCategories.forEach((category, index) => {
        const bgColor = category.bgColor || category.color || getCategoryColor(category.name || category);
        const textColor = category.textColor || 'white';
        const categoryName = category.name || category;
        
        const categoryItem = document.createElement('div');
        categoryItem.className = 'category-item';
        categoryItem.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="background-color: ${bgColor}; color: ${textColor}; padding: 4px 12px; border-radius: 12px;">${categoryName}</span>
                <input type="color" value="${bgColor}" onchange="updateInvestmentCategoryColor(${index}, this.value, 'bgColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
                <input type="color" value="${textColor}" onchange="updateInvestmentCategoryColor(${index}, this.value, 'textColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
            </div>
            <button class="delete-category" onclick="deleteInvestmentCategory(${index})">删除</button>
        `;
        categoriesList.appendChild(categoryItem);
    });
}

// 删除投资分类
function deleteInvestmentCategory(index) {
    investmentCategories.splice(index, 1);
    saveInvestmentCategories();
    renderInvestmentCategoriesList();
    updateInvestmentCategorySelect();
}

// 更新投资分类选择框
function updateInvestmentCategorySelect() {
    const select = document.getElementById('investmentCategory');
    select.innerHTML = '';
    investmentCategories.forEach(category => {
        const categoryName = category.name || category;
        const option = document.createElement('option');
        option.value = categoryName;
        option.textContent = categoryName;
        select.appendChild(option);
    });
}

// 添加投资收益
function addInvestment() {
    const id = currentEditInvestmentId || Date.now().toString();
    const platform = document.getElementById('investmentPlatform').value;
    const category = document.getElementById('investmentCategory').value;
    const year = parseInt(document.getElementById('investmentYear').value);
    const amount = parseFloat(document.getElementById('investmentAmount').value);
    const description = document.getElementById('investmentDescription').value;

    const investment = {
        id,
        platform,
        category,
        year,
        amount,
        description,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    if (currentEditInvestmentId) {
        // 编辑现有投资收益
        const investmentIndex = investments.findIndex(i => i.id === currentEditInvestmentId);
        if (investmentIndex !== -1) {
            investments[investmentIndex] = investment;
        }
        currentEditInvestmentId = null;
    } else {
        // 添加新投资收益
        investments.push(investment);
    }

    saveInvestments();
    renderInvestmentTable();
    updateInvestmentTrendChart();
    updateInvestmentYearSelector();
    updateInvestmentSummary();

    // 关闭表单
    document.getElementById('investmentFormContainer').style.display = 'none';
    document.getElementById('investmentForm').reset();
}

// 编辑投资收益
function editInvestment(id) {
    const investment = investments.find(i => i.id === id);
    if (investment) {
        currentEditInvestmentId = id;
        document.getElementById('investmentPlatform').value = investment.platform;
        document.getElementById('investmentCategory').value = investment.category;
        document.getElementById('investmentYear').value = investment.year;
        document.getElementById('investmentAmount').value = investment.amount;
        document.getElementById('investmentDescription').value = investment.description;
        document.getElementById('investmentFormContainer').style.display = 'block';
    }
}

// 删除投资收益
function deleteInvestment(id) {
    if (confirm('确定要删除这条投资收益记录吗？')) {
        investments = investments.filter(i => i.id !== id);
        saveInvestments();
        renderInvestmentTable();
        updateInvestmentTrendChart();
    }
}

// 渲染投资收益表格
// 更新投资收益年份选择器
function updateInvestmentYearSelector() {
    const yearSelector = document.getElementById('investmentYearFilter');
    const yearsWithData = [...new Set(investments.map(i => i.year))].sort();
    
    // 清空现有选项
    yearSelector.innerHTML = '';
    
    // 添加"有数据的那年至今"选项
    const allYearsOption = document.createElement('option');
    allYearsOption.value = 'all';
    if (yearsWithData.length > 0) {
        const firstYear = yearsWithData[0];
        allYearsOption.textContent = `${firstYear}年至今`;
    } else {
        allYearsOption.textContent = '所有年份';
    }
    allYearsOption.selected = true; // 默认选择全部年份
    yearSelector.appendChild(allYearsOption);
    
    // 只添加有数据的年份
    if (yearsWithData.length > 0) {
        yearsWithData.forEach(year => {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year;
            yearSelector.appendChild(option);
        });
    }
}

// 按年份筛选投资收益
function filterInvestmentsByYear() {
    updateInvestmentSummary();
    renderInvestmentTable();
}

// 更新投资收益总金额
function updateInvestmentSummary() {
    const summaryContainer = document.getElementById('investmentSummary');
    const selectedYear = document.getElementById('investmentYearFilter').value;
    
    // 筛选数据
    let filteredInvestments = investments;
    if (selectedYear !== 'all') {
        filteredInvestments = investments.filter(i => i.year.toString() === selectedYear);
    }
    
    // 计算总收益
    const totalAmount = filteredInvestments.reduce((sum, i) => sum + i.amount, 0);
    
    // 生成HTML - 只使用卡片格式
    let html = `
        <h3>${selectedYear === 'all' ? '全部年份' : selectedYear}收益汇总</h3>
        <div class="overview-cards">
            <div class="overview-card">
                <span class="label">总收益</span>
                <span class="value">¥${(totalAmount / 10000).toFixed(1)}万</span>
            </div>
        </div>
    `;
    
    summaryContainer.innerHTML = html;
}

// 渲染投资收益饼图
function renderInvestmentPieChart(categoryArray, totalAmount) {
    console.log('开始渲染饼图');
    console.log('categoryArray:', categoryArray);
    console.log('totalAmount:', totalAmount);
    
    const ctx = document.getElementById('investmentPieChart');
    console.log('ctx:', ctx);
    
    if (!ctx) {
        console.error('找不到饼图容器');
        return;
    }
    
    // 销毁旧图表
    if (window.investmentPieChart) {
        console.log('销毁旧图表');
        window.investmentPieChart.destroy();
    }
    
    const colors = [
        '#1a56db', '#0694a2', '#7e3af2', '#f05252', '#e02424', 
        '#ff5a1f', '#059669', '#10b981', '#3b82f6', '#6366f1'
    ];
    
    const labels = categoryArray.map(item => item.category);
    const data = categoryArray.map(item => item.amount);
    const percentages = categoryArray.map(item => totalAmount > 0 ? (item.amount / totalAmount * 100).toFixed(1) + '%' : '0%');
    
    console.log('labels:', labels);
    console.log('data:', data);
    console.log('percentages:', percentages);
    
    try {
        window.investmentPieChart = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: labels.map((label, i) => `${label} ${percentages[i]}`),
                datasets: [{
                    data: data,
                    backgroundColor: colors.slice(0, labels.length),
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            font: {
                                family: 'Noto Sans SC',
                                weight: '300',
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ¥${(context.raw / 10000).toFixed(1)}万`;
                            }
                        }
                    },
                    datalabels: {
                        display: true,
                        formatter: function(value) {
                            return (value / 10000).toFixed(1) + '万';
                        },
                        color: '#333',
                        font: {
                            family: 'Noto Sans SC',
                            weight: '400',
                            size: 12
                        },
                        align: 'center',
                        anchor: 'center'
                    }
                }
            }
        });
        console.log('饼图渲染成功');
    } catch (error) {
        console.error('饼图渲染失败:', error);
    }
}

function renderInvestmentTable() {
    const investmentTableBody = document.getElementById('investmentTableBody');
    investmentTableBody.innerHTML = '';

    // 获取当前选择的年份
    const selectedYear = document.getElementById('investmentYearFilter').value;
    
    // 筛选数据
    let filteredInvestments = investments;
    if (selectedYear !== 'all') {
        filteredInvestments = investments.filter(i => i.year.toString() === selectedYear);
    }

    if (filteredInvestments.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = '<td colspan="6">暂无投资收益记录</td>';
        investmentTableBody.appendChild(emptyRow);
        return;
    }

    filteredInvestments.forEach(investment => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${investment.platform}</td>
            <td><span class="category-tag ${investment.category}">${investment.category}</span></td>
            <td>${investment.year}</td>
            <td>¥${(investment.amount / 10000).toFixed(1)}万</td>
            <td>${investment.description || '-'}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn" onclick="editInvestment('${investment.id}')">✏️</button>
                    <button class="action-btn" onclick="deleteInvestment('${investment.id}')">🗑️</button>
                </div>
            </td>
        `;
        investmentTableBody.appendChild(row);
    });
}

// 初始化投资收益趋势图表
function initInvestmentTrendChart() {
    try {
        const ctx = document.getElementById('investmentTrendChart').getContext('2d');
        investmentTrendChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: '投资收益',
                    data: [],
                    backgroundColor: 'rgba(90, 174, 243, 0.6)', // 蓝色
                    borderColor: '#5AAEF3',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            font: {
                                family: 'Noto Sans SC',
                                weight: '300',
                                size: 14
                            },
                            boxWidth: 12,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                        titleColor: '#333',
                        bodyColor: '#333',
                        borderColor: '#ccc',
                        borderWidth: 1,
                        padding: 10,
                        boxPadding: 5,
                        usePointStyle: true,
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + (context.parsed.y / 10000).toFixed(1) + ' 万元';
                            }
                        }
                    },
                    datalabels: {
                        display: true,
                        formatter: function(value) {
                            return (value / 10000).toFixed(1) + '万';
                        },
                        color: '#333',
                        font: {
                            family: 'Noto Sans SC',
                            weight: '400',
                            size: 12
                        },
                        position: 'top',
                        align: 'center',
                        anchor: 'center'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: '收益金额 (万元)',
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        ticks: {
                            callback: function(value) {
                                return (value / 10000).toFixed(1);
                            },
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        grid: {
                            color: '#CCCCCC',
                            lineWidth: 1
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: '年份',
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        ticks: {
                            font: {
                                family: 'Noto Sans SC',
                                weight: '400',
                                size: 12
                            }
                        },
                        grid: {
                            color: '#CCCCCC',
                            lineWidth: 1
                        }
                    }
                }
            }
        });

        updateInvestmentTrendChart();
        console.log('投资收益趋势图表初始化成功');
    } catch (error) {
        console.error('投资收益趋势图表初始化失败:', error);
    }
}

// 更新投资收益趋势图表
function updateInvestmentTrendChart() {
    if (investmentTrendChart) {
        // 按年份分组计算每年的总收益
        const yearlyData = {};
        investments.forEach(investment => {
            if (!yearlyData[investment.year]) {
                yearlyData[investment.year] = 0;
            }
            yearlyData[investment.year] += investment.amount;
        });

        // 转换为图表所需的数据格式
        const years = Object.keys(yearlyData).sort();
        const amounts = years.map(year => yearlyData[year]);

        investmentTrendChart.data.labels = years;
        investmentTrendChart.data.datasets[0].data = amounts;
        investmentTrendChart.update();
    }
}

// 下载投资收益模板
function downloadInvestmentTemplate() {
    const ws = XLSX.utils.json_to_sheet([
        {
            '平台名称': '支付宝',
            '分类': '基金',
            '年份': 2026,
            '收益金额': 5000,
            '备注': '年度收益'
        }
    ]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '投资收益模板');
    XLSX.writeFile(wb, '投资收益模板.xlsx');
}

// 保存代办事项数据
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// 保存代办事项分类
function saveTodoCategories() {
    localStorage.setItem('todoCategories', JSON.stringify(todoCategories));
}

// 切换代办事项表单显示/隐藏
function toggleTodoForm() {
    const formContainer = document.getElementById('todoFormContainer');
    formContainer.style.display = formContainer.style.display === 'block' ? 'none' : 'block';
    if (formContainer.style.display === 'block') {
        // 重置表单
        document.getElementById('todoForm').reset();
        document.getElementById('todoId').value = '';
        currentEditTodoId = null;
    }
}

// 切换代办事项分类管理表单显示/隐藏
function toggleTodoCategoriesForm() {
    const formContainer = document.getElementById('todoCategoriesFormContainer');
    formContainer.style.display = formContainer.style.display === 'block' ? 'none' : 'block';
    if (formContainer.style.display === 'block') {
        renderTodoCategoriesList();
    }
}

// 渲染代办事项分类列表
function renderTodoCategoriesList() {
    const categoriesList = document.getElementById('todoCategoriesList');
    categoriesList.innerHTML = '';
    
    todoCategories.forEach((category, index) => {
        const categoryItem = document.createElement('div');
        categoryItem.className = 'category-item';
        categoryItem.innerHTML = `
            <span style="background-color: ${category.bgColor}; color: ${category.textColor}; padding: 4px 12px; border-radius: 12px;">${category.name}</span>
            <button class="btn btn-sm" onclick="deleteTodoCategory('${category.name}')">删除</button>
        `;
        categoriesList.appendChild(categoryItem);
    });
}

// 添加代办事项分类
function addTodoCategory() {
    const newCategory = document.getElementById('todoNewCategory').value.trim();
    if (newCategory && !todoCategories.some(c => c.name === newCategory)) {
        // 为新分类设置颜色
        let bgColor, textColor;
        if (newCategory === '财务') {
            bgColor = 'rgb(232, 245, 233)';
            textColor = 'rgb(46, 125, 50)';
        } else if (newCategory === '纪念日') {
            bgColor = 'rgb(252, 228, 236)';
            textColor = 'rgb(198, 40, 90)';
        } else if (newCategory === '医疗') {
            bgColor = 'rgb(225, 245, 254)';
            textColor = 'rgb(2, 136, 209)';
        } else {
            const color = getCategoryColor(newCategory);
            bgColor = color;
            textColor = 'white';
        }
        todoCategories.push({ name: newCategory, color: textColor, bgColor: bgColor, textColor: textColor });
        saveTodoCategories();
        renderTodoCategoriesList();
        renderTodoCategories();
        document.getElementById('todoNewCategory').value = '';
    }
}

// 删除代办事项分类
function deleteTodoCategory(categoryName) {
    if (confirm(`确定要删除分类 "${categoryName}" 吗？`)) {
        todoCategories = todoCategories.filter(c => c.name !== categoryName);
        saveTodoCategories();
        renderTodoCategoriesList();
        renderTodoCategories();
    }
}

// 渲染代办事项分类到下拉菜单
function renderTodoCategories() {
    const categorySelect = document.getElementById('todoCategory');
    const categoryFilter = document.getElementById('todoCategoryFilter');
    
    // 清空现有选项
    categorySelect.innerHTML = '';
    categoryFilter.innerHTML = '<option value="all">全部分类</option>';
    
    todoCategories.forEach(category => {
        // 添加到表单下拉框
        const option1 = document.createElement('option');
        option1.value = category.name;
        option1.textContent = category.name;
        categorySelect.appendChild(option1);
        
        // 添加到筛选下拉框
        const option2 = document.createElement('option');
        option2.value = category.name;
        option2.textContent = category.name;
        categoryFilter.appendChild(option2);
    });
}

// 添加或编辑代办事项
function addTodo() {
    const id = document.getElementById('todoId').value;
    const date = document.getElementById('todoDate').value;
    const category = document.getElementById('todoCategory').value;
    const title = document.getElementById('todoTitle').value;
    const description = document.getElementById('todoDescription').value;
    
    const todo = {
        id: id || Date.now().toString() + Math.random().toString(),
        date,
        category,
        title,
        description,
        syncStatus: id ? (todos.find(t => t.id === id).syncStatus || 'manual') : 'manual', // 手动添加标记
        createdAt: id ? todos.find(t => t.id === id).createdAt : new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    if (id) {
        // 编辑现有事项
        const index = todos.findIndex(t => t.id === id);
        if (index !== -1) {
            todos[index] = todo;
        }
    } else {
        // 添加新事项
        todos.push(todo);
    }
    
    saveTodos();
    // 同时更新日历和表格视图
    addTodosToCalendar();
    renderTodoTable();
    document.getElementById('todoFormContainer').style.display = 'none';
    document.getElementById('todoForm').reset();
    currentEditTodoId = null;
}

// 编辑代办事项
function editTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        currentEditTodoId = id;
        document.getElementById('todoId').value = todo.id;
        document.getElementById('todoDate').value = todo.date;
        document.getElementById('todoCategory').value = todo.category;
        document.getElementById('todoTitle').value = todo.title;
        document.getElementById('todoDescription').value = todo.description;
        document.getElementById('todoFormContainer').style.display = 'block';
    }
}

// 删除代办事项
function deleteTodo(id) {
    if (confirm('确定要删除这条代办事项吗？')) {
        todos = todos.filter(t => t.id !== id);
        saveTodos();
        // 同时更新日历和表格视图
        addTodosToCalendar();
        renderTodoTable();
    }
}

// 筛选代办事项
function filterTodos() {
    // 同时更新日历和表格视图
    addTodosToCalendar();
    renderTodoTable();
}

// 渲染代办事项表格
function renderTodoTable() {
    const todoTableBody = document.getElementById('todoTableBody');
    todoTableBody.innerHTML = '';
    
    // 获取当前筛选条件
    const filterCategory = document.getElementById('todoCategoryFilter').value;
    const filterSync = document.getElementById('todoSyncFilter').value;
    
    // 确保所有代办事项都有syncStatus属性
    todos.forEach(todo => {
        if (todo.syncStatus === undefined) {
            todo.syncStatus = 'manual'; // 默认标记为手动
        }
    });
    
    // 筛选数据
    let filteredTodos = todos;
    
    // 按分类筛选
    if (filterCategory !== 'all') {
        filteredTodos = filteredTodos.filter(todo => todo.category === filterCategory);
    }
    
    // 按同步状态筛选
    if (filterSync !== 'all') {
        filteredTodos = filteredTodos.filter(todo => todo.syncStatus === filterSync);
    }
    
    if (filteredTodos.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = '<td colspan="7" style="text-align: center;">暂无代办事项</td>';
        todoTableBody.appendChild(emptyRow);
        return;
    }
    
    // 按日期排序
    const sortedTodos = [...filteredTodos].sort((a, b) => new Date(a.date) - new Date(b.date));
    
    sortedTodos.forEach((todo, index) => {
        const syncStatusText = todo.syncStatus === 'synced' ? '同步' : '手动';
        // 获取分类颜色
        const category = todoCategories.find(c => c.name === todo.category);
        const bgColor = category ? category.bgColor : '#f0f0f0';
        const textColor = category ? category.textColor : '#333';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${todo.date}</td>
            <td><span style="background-color: ${bgColor}; color: ${textColor}; padding: 4px 12px; border-radius: 12px;">${todo.category}</span></td>
            <td>${todo.title}</td>
            <td>${todo.description || '-'}</td>
            <td>${syncStatusText}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn" onclick="editTodo('${todo.id}')">✏️</button>
                    <button class="action-btn" onclick="deleteTodo('${todo.id}')">🗑️</button>
                </div>
            </td>
        `;
        todoTableBody.appendChild(row);
    });
    
    // 保存更新后的数据
    saveTodos();
}

// 导出代办事项
function exportTodos() {
    const exportData = todos.map((todo, index) => ({
        '序号': index + 1,
        '时间': todo.date,
        '事项分类': todo.category,
        '事项': todo.title,
        '备注': todo.description || '',
        '状态': todo.syncStatus === 'synced' ? '同步数据' : '非同步数据'
    }));
    
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, '代办事项');
    
    // 添加当天日期到文件名
    const today = new Date().toISOString().split('T')[0];
    XLSX.writeFile(workbook, `代办事项_${today}.xlsx`);
}

// 导入代办事项
function importTodos() {
    document.getElementById('todoFile').click();
}

// 处理代办事项文件导入
function handleTodoFileImport(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    const importType = prompt('请选择导入方式:\n1. 覆盖原有数据\n2. 追加数据\n\n输入数字 1 或 2');
    if (!importType || (importType !== '1' && importType !== '2')) {
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const firstSheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[firstSheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet);
            
            // 处理导入的数据
            const importedTodos = jsonData.map(item => ({
                id: Date.now().toString() + Math.random().toString(),
                date: item['时间'] || new Date().toISOString().split('T')[0],
                category: item['事项分类'] || '其他',
                title: item['事项'] || '',
                description: item['备注'] || '',
                syncStatus: 'manual', // 导入的事项标记为手动
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            }));
            
            // 自动添加新的分类
            importedTodos.forEach(todo => {
                if (todo.category && !todoCategories.includes(todo.category)) {
                    todoCategories.push(todo.category);
                }
            });
            
            // 保存分类到本地存储
            saveTodoCategories();
            renderTodoCategories();
            
            // 保存导入的数据
            if (importType === '1') {
                // 覆盖原有数据
                todos = importedTodos;
            } else {
                // 追加数据
                todos = [...todos, ...importedTodos];
            }
            
            saveTodos();
            renderTodoTable();
            alert('代办事项导入成功！');
        } catch (error) {
            console.error('代办事项导入失败:', error);
            alert('代办事项导入失败，请检查文件格式');
        }
    };
    reader.readAsArrayBuffer(file);
}

// 下载代办事项导入模板
function downloadTodoTemplate() {
    const templateData = [
        { '时间': '2026-04-15', '事项分类': '财务', '事项': '存款到期', '备注': '银行名称-本息金额' }
    ];
    
    const worksheet = XLSX.utils.json_to_sheet(templateData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, '代办事项模板');
    
    // 添加当天日期到文件名
    const today = new Date().toISOString().split('T')[0];
    XLSX.writeFile(workbook, `代办事项导入模板_${today}.xlsx`);
}

// 自动同步存款到期的代办事项
function syncDepositTodos() {
    // 遍历所有存款
    deposits.forEach(deposit => {
        // 检查是否已经存在对应的代办事项
        const existingTodo = todos.find(todo => 
            todo.category === '财务' && 
            todo.title === '存款到期' && 
            todo.date === deposit.endDate && 
            todo.description.includes(deposit.bankName)
        );
        
        if (!existingTodo) {
            // 创建新的代办事项
            const todo = {
                id: Date.now().toString() + Math.random().toString(),
                date: deposit.endDate,
                category: '财务',
                title: '存款到期',
                description: `${deposit.bankName}-¥${(deposit.totalAmount / 10000).toFixed(1)}万`,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            todos.push(todo);
        }
    });
    
    // 保存并更新表格
    saveTodos();
    renderTodoTable();
}

// 为代办事项文件输入添加事件监听器
function setupTodoEventListeners() {
    document.getElementById('todoFile').addEventListener('change', handleTodoFileImport);
}

// 在初始化函数中添加代办事项相关的初始化
function initTodoModule() {
    renderTodoCategories();
    renderTodoTable();
    renderCalendar();
    syncDepositTodos();
    setupTodoEventListeners();
}

// 导入投资收益数据
function importInvestments() {
    const importType = prompt('请选择导入方式:\n1. 覆盖原有数据\n2. 追加数据\n\n输入数字 1 或 2');
    if (!importType || (importType !== '1' && importType !== '2')) {
        return;
    }

    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.xlsx, .xls';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const data = new Uint8Array(e.target.result);
                    const workbook = XLSX.read(data, { type: 'array' });
                    const firstSheetName = workbook.SheetNames[0];
                    const worksheet = workbook.Sheets[firstSheetName];
                    const jsonData = XLSX.utils.sheet_to_json(worksheet);

                    // 处理导入的数据
                    const importedInvestments = jsonData.map(item => ({
                        id: Date.now().toString() + Math.random().toString(),
                        platform: item['平台名称'] || '',
                        category: item['分类'] || '其他',
                        year: parseInt(item['年份']) || new Date().getFullYear(),
                        amount: parseFloat(item['收益金额']) || 0,
                        description: item['备注'] || '',
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    }));

                    // 自动添加新的分类
                    importedInvestments.forEach(investment => {
                        if (investment.category && !investmentCategories.includes(investment.category)) {
                            investmentCategories.push(investment.category);
                        }
                    });

                    // 保存导入的数据
                    if (importType === '1') {
                        // 覆盖原有数据
                        investments = importedInvestments;
                    } else {
                        // 追加数据
                        investments = [...investments, ...importedInvestments];
                    }

                    saveInvestments();
                    saveInvestmentCategories();
                    renderInvestmentTable();
                    updateInvestmentTrendChart();
                    updateInvestmentYearSelector();
                    updateInvestmentSummary();
                    console.log('投资收益导入成功，共导入', importedInvestments.length, '条记录');
                    alert('导入成功！');
                } catch (error) {
                    console.error('导入失败:', error);
                    alert('导入失败，请检查文件格式是否正确。');
                }
            };
            reader.readAsArrayBuffer(file);
        }
    };
    input.click();
}

// 导出投资收益数据
function exportInvestments() {
    const exportData = investments.map(investment => ({
        '平台名称': investment.platform,
        '分类': investment.category,
        '年份': investment.year,
        '收益金额': investment.amount,
        '备注': investment.description
    }));

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '投资收益明细');
    
    // 添加当天日期到文件名
    const today = new Date().toISOString().split('T')[0];
    XLSX.writeFile(wb, `投资收益明细_${today}.xlsx`);
}

// 保存保险管理说明文字
function saveInsuranceDescription() {
    const description = document.getElementById('insuranceDescription').innerHTML;
    localStorage.setItem('insuranceDescription', description);
}

// 加载保险管理说明文字
function loadInsuranceDescription() {
    const savedDescription = localStorage.getItem('insuranceDescription');
    if (savedDescription) {
        document.getElementById('insuranceDescription').innerHTML = savedDescription;
    }
}

// 保险模块初始化
function initInsuranceModule() {
    renderInsuranceCategories();
    renderFamilyMembers();
    renderInsuranceTable();
    loadInsuranceDescription();
    setupInsuranceEventListeners();
    // 默认隐藏详情列
    const detailsCols = document.querySelectorAll('#insuranceTable .col-details');
    detailsCols.forEach(col => col.style.display = 'none');
    document.getElementById('toggleInsuranceDetailsBtn').textContent = '展开详情';
}

// 保存保险数据
function saveInsurances() {
    localStorage.setItem('insurances', JSON.stringify(insurances));
}

// 保存保险分类
function saveInsuranceCategories() {
    localStorage.setItem('insuranceCategories', JSON.stringify(insuranceCategories));
}

// 保存家庭成员
function saveFamilyMembers() {
    localStorage.setItem('familyMembers', JSON.stringify(familyMembers));
}

// 切换保险表单显示
function toggleInsuranceForm() {
    const formContainer = document.getElementById('insuranceFormContainer');
    if (formContainer.style.display === 'block') {
        formContainer.style.display = 'none';
        document.getElementById('insuranceForm').reset();
        document.getElementById('insuranceFilePreview').innerHTML = '';
        currentEditInsuranceId = null;
    } else {
        formContainer.style.display = 'block';
    }
}

// 切换保险分类管理表单显示
function toggleInsuranceCategoriesForm() {
    const formContainer = document.getElementById('insuranceCategoriesFormContainer');
    if (formContainer.style.display === 'block') {
        formContainer.style.display = 'none';
    } else {
        formContainer.style.display = 'block';
        renderInsuranceCategoriesList();
    }
}

// 切换家庭成员管理表单显示
function toggleFamilyMembersForm() {
    const formContainer = document.getElementById('familyMembersFormContainer');
    if (formContainer.style.display === 'block') {
        formContainer.style.display = 'none';
    } else {
        formContainer.style.display = 'block';
        renderFamilyMembersList();
    }
}

// 渲染保险分类选择框
function renderInsuranceCategories() {
    const categorySelect = document.getElementById('insuranceCategory');
    categorySelect.innerHTML = '';
    insuranceCategories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.name;
        option.textContent = category.name;
        categorySelect.appendChild(option);
    });
}

// 渲染保险分类列表
function renderInsuranceCategoriesList() {
    const categoriesList = document.getElementById('insuranceCategoriesList');
    categoriesList.innerHTML = '';
    insuranceCategories.forEach((category, index) => {
        const bgColor = category.bgColor || category.color || '#3498db';
        const textColor = category.textColor || 'white';
        
        const categoryItem = document.createElement('div');
        categoryItem.className = 'category-item';
        categoryItem.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="background-color: ${bgColor}; color: ${textColor}; padding: 4px 12px; border-radius: 12px;">${category.name}</span>
                <input type="color" value="${bgColor}" onchange="updateInsuranceCategoryColor(${index}, this.value, 'bgColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
                <input type="color" value="${textColor}" onchange="updateInsuranceCategoryColor(${index}, this.value, 'textColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
            </div>
            <button class="delete-category" onclick="deleteInsuranceCategory(${index})">删除</button>
        `;
        categoriesList.appendChild(categoryItem);
    });
}

// 添加保险分类
function addInsuranceCategory() {
    const newCategory = document.getElementById('insuranceNewCategory').value.trim();
    if (newCategory && !insuranceCategories.some(cat => cat.name === newCategory)) {
        // 使用自动配色函数
        const colors = getCategoryColor(newCategory);
        insuranceCategories.push({ name: newCategory, color: colors.textColor, bgColor: colors.bgColor, textColor: colors.textColor });
        saveInsuranceCategories();
        renderInsuranceCategoriesList();
        renderInsuranceCategories();
        document.getElementById('insuranceNewCategory').value = '';
    }
}

// 删除保险分类
function deleteInsuranceCategory(index) {
    insuranceCategories.splice(index, 1);
    saveInsuranceCategories();
    renderInsuranceCategoriesList();
    renderInsuranceCategories();
}

// 更新保险分类颜色
function updateInsuranceCategoryColor(index, color, colorType) {
    if (colorType === 'bgColor') {
        insuranceCategories[index].bgColor = color;
        insuranceCategories[index].color = color; // 保持向后兼容
    } else if (colorType === 'textColor') {
        insuranceCategories[index].textColor = color;
    } else {
        insuranceCategories[index].color = color;
        insuranceCategories[index].bgColor = color; // 保持向后兼容
    }
    saveInsuranceCategories();
    renderInsuranceCategoriesList();
}

// 渲染家庭成员选择框
function renderFamilyMembers() {
    const holderSelect = document.getElementById('insuranceHolder');
    const insuredSelect = document.getElementById('insuranceInsured');
    
    // 清空现有选项
    holderSelect.innerHTML = '';
    insuredSelect.innerHTML = '';
    
    // 添加家庭成员选项
    familyMembers.forEach(member => {
        const holderOption = document.createElement('option');
        holderOption.value = member.name;
        holderOption.textContent = member.name;
        holderSelect.appendChild(holderOption);
        
        const insuredOption = document.createElement('option');
        insuredOption.value = member.name;
        insuredOption.textContent = member.name;
        insuredSelect.appendChild(insuredOption);
    });
}

// 渲染家庭成员列表
function renderFamilyMembersList() {
    const membersList = document.getElementById('familyMembersList');
    membersList.innerHTML = '';
    familyMembers.forEach((member, index) => {
        const bgColor = member.bgColor || 'rgb(224, 242, 241)';
        const textColor = member.textColor || 'rgb(0, 105, 92)';
        
        const memberItem = document.createElement('div');
        memberItem.className = 'category-item';
        memberItem.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="background-color: ${bgColor}; color: ${textColor}; padding: 4px 12px; border-radius: 12px;">${member.name}</span>
                <input type="color" value="${bgColor}" onchange="updateFamilyMemberColor(${index}, this.value, 'bgColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
                <input type="color" value="${textColor}" onchange="updateFamilyMemberColor(${index}, this.value, 'textColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
            </div>
            <button class="delete-category" onclick="deleteFamilyMember(${index})">删除</button>
        `;
        membersList.appendChild(memberItem);
    });
}

// 添加家庭成员
function addFamilyMember() {
    const newMember = document.getElementById('familyMemberName').value.trim();
    if (newMember && !familyMembers.some(member => member.name === newMember)) {
        // 为新成员生成默认颜色
        const colors = getCategoryColor(newMember);
        familyMembers.push({
            name: newMember,
            bgColor: colors.bgColor,
            textColor: colors.textColor
        });
        saveFamilyMembers();
        renderFamilyMembersList();
        renderFamilyMembers();
        document.getElementById('familyMemberName').value = '';
    }
}

// 删除家庭成员
function deleteFamilyMember(index) {
    familyMembers.splice(index, 1);
    saveFamilyMembers();
    renderFamilyMembersList();
    renderFamilyMembers();
}

// 更新家庭成员颜色
function updateFamilyMemberColor(index, value, colorType) {
    familyMembers[index][colorType] = value;
    saveFamilyMembers();
    renderFamilyMembersList();
    renderFamilyMembers();
}

// 负债管理模块

// 保存负债数据
function saveLiabilities() {
    localStorage.setItem('liabilities', JSON.stringify(liabilities));
}

// 切换负债表单显示
function toggleLiabilityForm() {
    const formContainer = document.getElementById('liabilityFormContainer');
    if (formContainer.style.display === 'block') {
        formContainer.style.display = 'none';
        document.getElementById('liabilityForm').reset();
        currentEditLiabilityId = null;
    } else {
        formContainer.style.display = 'block';
    }
}

// 添加/编辑负债
function addLiability() {
    const name = document.getElementById('liabilityName').value;
    const type = document.getElementById('liabilityType').value;
    const amount = parseFloat(document.getElementById('liabilityAmount').value) || 0;
    const interestRate = parseFloat(document.getElementById('liabilityInterestRate').value) || 0;
    const term = parseInt(document.getElementById('liabilityTerm').value) || 0;
    const termUnit = document.getElementById('liabilityTermUnit').value;
    const monthlyPayment = parseFloat(document.getElementById('liabilityMonthlyPayment').value) || 0;
    const owner = document.getElementById('liabilityOwner').value || '';
    const description = document.getElementById('liabilityDescription').value || '';

    if (currentEditLiabilityId) {
        // 编辑现有负债
        const liabilityIndex = liabilities.findIndex(liability => liability.id === currentEditLiabilityId);
        if (liabilityIndex !== -1) {
            liabilities[liabilityIndex] = {
                ...liabilities[liabilityIndex],
                name,
                type,
                amount,
                interestRate,
                term,
                termUnit,
                monthlyPayment,
                owner,
                description,
                updatedAt: new Date().toISOString()
            };
        }
        currentEditLiabilityId = null;
    } else {
        // 添加新负债
        const liability = {
            id: Date.now().toString() + Math.random().toString(),
            name,
            type,
            amount,
            interestRate,
            term,
            termUnit,
            monthlyPayment,
            owner,
            description,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        liabilities.push(liability);
    }

    saveLiabilities();
    renderLiabilitiesTable();
    updateLiabilitiesStats();
    document.getElementById('liabilityFormContainer').style.display = 'none';
    document.getElementById('liabilityForm').reset();
}

// 编辑负债
function editLiability(id) {
    const liability = liabilities.find(liability => liability.id === id);
    if (liability) {
        currentEditLiabilityId = id;
        document.getElementById('liabilityName').value = liability.name;
        document.getElementById('liabilityType').value = liability.type;
        document.getElementById('liabilityAmount').value = liability.amount;
        document.getElementById('liabilityInterestRate').value = liability.interestRate;
        document.getElementById('liabilityTerm').value = liability.term;
        document.getElementById('liabilityTermUnit').value = liability.termUnit;
        document.getElementById('liabilityMonthlyPayment').value = liability.monthlyPayment;
        document.getElementById('liabilityOwner').value = liability.owner;
        document.getElementById('liabilityDescription').value = liability.description;
        document.getElementById('liabilityFormContainer').style.display = 'block';
    }
}

// 删除负债
function deleteLiability(id) {
    if (confirm('确定要删除这条负债吗？')) {
        liabilities = liabilities.filter(liability => liability.id !== id);
        saveLiabilities();
        renderLiabilitiesTable();
        updateLiabilitiesStats();
    }
}

// 渲染负债表格
function renderLiabilitiesTable() {
    const liabilitiesTableBody = document.getElementById('liabilitiesTableBody');
    liabilitiesTableBody.innerHTML = '';

    if (liabilities.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = '<td colspan="7" style="text-align: center;">暂无负债</td>';
        liabilitiesTableBody.appendChild(emptyRow);
        return;
    }

    // 按金额倒序排序
    const sortedLiabilities = [...liabilities].sort((a, b) => b.amount - a.amount);

    sortedLiabilities.forEach(liability => {
        const typeText = liability.type === 'longTerm' ? '长期负债' : liability.type === 'mediumTerm' ? '中期负债' : '短期负债';
        const typeClass = liability.type;
        const interestRateClass = liability.interestRate > 10 ? 'high' : liability.interestRate > 5 ? 'medium' : 'low';
        const termText = liability.term + (liability.termUnit === 'month' ? '个月' : '年');
        const categoryColor = getCategoryColor(typeText);

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${liability.name}</td>
            <td><span class="category-tag" style="background-color: ${categoryColor}">${typeText}</span></td>
            <td>¥${(liability.amount / 10000).toFixed(2)}万</td>
            <td class="interest-rate ${interestRateClass}">${liability.interestRate}%</td>
            <td>${termText}</td>
            <td>¥${liability.monthlyPayment}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn" onclick="editLiability('${liability.id}')">✏️</button>
                    <button class="action-btn" onclick="deleteLiability('${liability.id}')">🗑️</button>
                </div>
            </td>
        `;
        liabilitiesTableBody.appendChild(row);
    });
}

// 计算并更新负债统计数据
function updateLiabilitiesStats() {
    const totalLiabilities = liabilities.reduce((sum, liability) => sum + liability.amount, 0);
    const totalMonthlyPayment = liabilities.reduce((sum, liability) => sum + liability.monthlyPayment, 0);
    const liabilitiesCount = liabilities.length;

    // 计算负债率（这里假设总资产为金融资产+固定资产，实际应该根据实际情况调整）
    const financialAssets = assets.filter(asset => asset.type === 'financialAsset').reduce((sum, asset) => sum + asset.amount, 0);
    const fixedAssets = assets.filter(asset => asset.type === 'fixedAsset').reduce((sum, asset) => sum + asset.amount, 0);
    const totalAssets = financialAssets + fixedAssets;
    const liabilitiesRate = totalAssets > 0 ? (totalLiabilities / totalAssets) * 100 : 0;

    // 计算负债状态
    let liabilitiesStatus = '健康';
    if (liabilitiesRate > 50) {
        liabilitiesStatus = '风险';
    } else if (liabilitiesRate > 30) {
        liabilitiesStatus = '警告';
    }

    // 假设月收入为10000元，实际应该根据实际情况调整
    const monthlyIncome = 10000;
    const paymentPercentage = monthlyIncome > 0 ? (totalMonthlyPayment / monthlyIncome) * 100 : 0;

    // 更新统计数据
    document.getElementById('totalLiabilities').textContent = `¥${(totalLiabilities / 10000).toFixed(2)}万`;
    document.getElementById('liabilitiesCount').textContent = `${liabilitiesCount}项负债`;
    document.getElementById('liabilitiesRate').textContent = `${liabilitiesRate.toFixed(1)}%`;
    document.getElementById('liabilitiesStatus').textContent = liabilitiesStatus;
    document.getElementById('monthlyPayment').textContent = `¥${totalMonthlyPayment}`;
    document.getElementById('paymentPercentage').textContent = `占月收 ${paymentPercentage.toFixed(1)}%`;
}

// 按金额排序负债
function sortLiabilitiesByAmount() {
    liabilities.sort((a, b) => b.amount - a.amount);
    saveLiabilities();
    renderLiabilitiesTable();
}

// 保存负债分类
function saveLiabilityCategories() {
    localStorage.setItem('liabilityCategories', JSON.stringify(liabilityCategories));
}

// 渲染负债分类列表
function renderLiabilityCategoriesList() {
    const categoriesList = document.getElementById('liabilityCategoriesList');
    categoriesList.innerHTML = '';
    liabilityCategories.forEach((category, index) => {
        const bgColor = category.bgColor || category.color || getCategoryColor(category.name || category);
        const textColor = category.textColor || 'white';
        const categoryName = category.name || category;
        
        const categoryItem = document.createElement('div');
        categoryItem.className = 'category-item';
        categoryItem.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="background-color: ${bgColor}; color: ${textColor}; padding: 4px 12px; border-radius: 12px;">${categoryName}</span>
                <input type="color" value="${bgColor}" onchange="updateLiabilityCategoryColor(${index}, this.value, 'bgColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
                <input type="color" value="${textColor}" onchange="updateLiabilityCategoryColor(${index}, this.value, 'textColor')" style="width: 40px; height: 30px; border: none; border-radius: 4px; cursor: pointer;">
            </div>
            <button class="delete-category" onclick="deleteLiabilityCategory(${index})">删除</button>
        `;
        categoriesList.appendChild(categoryItem);
    });
}

// 添加负债分类
function addLiabilityCategory() {
    const newCategory = document.getElementById('liabilityNewCategory').value.trim();
    if (newCategory && !liabilityCategories.some(cat => cat.name === newCategory || cat === newCategory)) {
        // 使用自动配色函数
        const colors = getCategoryColor(newCategory);
        liabilityCategories.push({ name: newCategory, color: colors.textColor, bgColor: colors.bgColor, textColor: colors.textColor });
        saveLiabilityCategories();
        renderLiabilityCategoriesList();
        document.getElementById('liabilityNewCategory').value = '';
    }
}

// 更新负债分类颜色
function updateLiabilityCategoryColor(index, color, colorType) {
    if (typeof liabilityCategories[index] === 'string') {
        // 转换旧格式为新格式
        const categoryName = liabilityCategories[index];
        const bgColor = getCategoryColor(categoryName);
        liabilityCategories[index] = { name: categoryName, color: bgColor, bgColor: bgColor, textColor: 'white' };
    }
    
    if (colorType === 'bgColor') {
        liabilityCategories[index].bgColor = color;
        liabilityCategories[index].color = color; // 保持向后兼容
    } else if (colorType === 'textColor') {
        liabilityCategories[index].textColor = color;
    } else {
        liabilityCategories[index].color = color;
        liabilityCategories[index].bgColor = color; // 保持向后兼容
    }
    saveLiabilityCategories();
    renderLiabilityCategoriesList();
}

// 删除负债分类
function deleteLiabilityCategory(index) {
    liabilityCategories.splice(index, 1);
    saveLiabilityCategories();
    renderLiabilityCategoriesList();
}

// 切换负债分类管理表单显示
function toggleLiabilityCategoriesForm() {
    const formContainer = document.getElementById('liabilityCategoriesFormContainer');
    if (formContainer.style.display === 'block') {
        formContainer.style.display = 'none';
    } else {
        formContainer.style.display = 'block';
        renderLiabilityCategoriesList();
    }
}

// 下载负债导入模板
function downloadLiabilityTemplate() {
    const templateData = [
        { '负债名称': '房贷', '类型': '长期负债', '金额': 420000, '利率': 4.35, '期限': 20, '期限单位': '年', '月供': 2623, '负债人': '家庭', '描述': '购房贷款' }
    ];
    
    const worksheet = XLSX.utils.json_to_sheet(templateData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, '负债模板');
    
    // 添加当天日期到文件名
    const today = new Date().toISOString().split('T')[0];
    XLSX.writeFile(workbook, `负债导入模板_${today}.xlsx`);
}

// 导入负债数据
function importLiabilities() {
    const importType = prompt('请选择导入方式:\n1. 覆盖原有数据\n2. 追加数据\n\n输入数字 1 或 2');
    if (!importType || (importType !== '1' && importType !== '2')) {
        return;
    }

    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.xlsx, .xls';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const data = new Uint8Array(e.target.result);
                    const workbook = XLSX.read(data, { type: 'array' });
                    const firstSheetName = workbook.SheetNames[0];
                    const worksheet = workbook.Sheets[firstSheetName];
                    const jsonData = XLSX.utils.sheet_to_json(worksheet);

                    // 处理导入的数据
                    const importedLiabilities = jsonData.map(item => {
                        const typeMap = {
                            '长期负债': 'longTerm',
                            '中期负债': 'mediumTerm',
                            '短期负债': 'shortTerm'
                        };
                        
                        return {
                            id: Date.now().toString() + Math.random().toString(),
                            name: item['负债名称'] || '',
                            type: typeMap[item['类型']] || 'longTerm',
                            amount: parseFloat(item['金额']) || 0,
                            interestRate: parseFloat(item['利率']) || 0,
                            term: parseInt(item['期限']) || 0,
                            termUnit: item['期限单位'] || '年',
                            monthlyPayment: parseFloat(item['月供']) || 0,
                            owner: item['负债人'] || '',
                            description: item['描述'] || '',
                            createdAt: new Date().toISOString(),
                            updatedAt: new Date().toISOString()
                        };
                    });

                    // 保存导入的数据
                    if (importType === '1') {
                        // 覆盖原有数据
                        liabilities = importedLiabilities;
                    } else {
                        // 追加数据
                        liabilities = [...liabilities, ...importedLiabilities];
                    }

                    saveLiabilities();
                    renderLiabilitiesTable();
                    updateLiabilitiesStats();
                    console.log('负债数据导入成功，共导入', importedLiabilities.length, '条记录');
                    alert('导入成功！');
                } catch (error) {
                    console.error('导入失败:', error);
                    alert('导入失败，请检查文件格式是否正确。');
                }
            };
            reader.readAsArrayBuffer(file);
        }
    };
    input.click();
}

// 导出负债数据
function exportLiabilities() {
    const typeMap = {
        'longTerm': '长期负债',
        'mediumTerm': '中期负债',
        'shortTerm': '短期负债'
    };
    
    const exportData = liabilities.map(liability => ({
        '负债名称': liability.name,
        '类型': typeMap[liability.type] || liability.type,
        '金额': liability.amount,
        '利率': liability.interestRate,
        '期限': liability.term,
        '月供': liability.monthlyPayment,
        '更新时间': liability.updatedAt ? new Date(liability.updatedAt).toLocaleString() : '',
        '描述': liability.description,
        '负债人': liability.owner,
        '期限单位': liability.termUnit
    }));

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '负债明细');
    
    // 添加当天日期到文件名
    const today = new Date().toISOString().split('T')[0];
    XLSX.writeFile(wb, `负债明细_${today}.xlsx`);
}

// 初始化负债年月选择器
function initLiabilityYearMonthSelector() {
    const yearMonthSelect = document.getElementById('liabilityYearMonthFilter');
    yearMonthSelect.innerHTML = '';
    
    // 添加"所有年月"选项
    const allOption = document.createElement('option');
    allOption.value = 'all';
    allOption.textContent = '所有年月';
    yearMonthSelect.appendChild(allOption);
    
    // 收集所有负债的年月
    const yearMonths = new Set();
    liabilities.forEach(liability => {
        const updatedDate = new Date(liability.updatedAt);
        const year = updatedDate.getFullYear();
        const month = (updatedDate.getMonth() + 1).toString().padStart(2, '0');
        const yearMonth = `${year}-${month}`;
        yearMonths.add(yearMonth);
    });
    
    // 转换为数组并排序（降序）
    const sortedYearMonths = Array.from(yearMonths).sort().reverse();
    
    // 生成有数据的年月选项
    sortedYearMonths.forEach(yearMonth => {
        const option = document.createElement('option');
        option.value = yearMonth;
        option.textContent = yearMonth;
        yearMonthSelect.appendChild(option);
    });
    
    // 添加事件监听器
    yearMonthSelect.addEventListener('change', function() {
        renderLiabilitiesTable();
    });
}

// 初始化资产年月选择器
function initAssetYearMonthSelector() {
    const yearMonthSelect = document.getElementById('assetYearMonthFilter');
    yearMonthSelect.innerHTML = '';
    
    // 添加"所有年月"选项
    const allOption = document.createElement('option');
    allOption.value = 'all';
    allOption.textContent = '所有年月';
    yearMonthSelect.appendChild(allOption);
    
    // 收集所有资产的年月
    const yearMonths = new Set();
    assets.forEach(asset => {
        const assetDate = new Date(asset.date);
        const year = assetDate.getFullYear();
        const month = (assetDate.getMonth() + 1).toString().padStart(2, '0');
        const yearMonth = `${year}-${month}`;
        yearMonths.add(yearMonth);
    });
    
    // 转换为数组并排序（降序）
    const sortedYearMonths = Array.from(yearMonths).sort().reverse();
    
    // 生成有数据的年月选项
    sortedYearMonths.forEach(yearMonth => {
        const option = document.createElement('option');
        option.value = yearMonth;
        option.textContent = yearMonth;
        yearMonthSelect.appendChild(option);
    });
    
    // 添加事件监听器
    yearMonthSelect.addEventListener('change', function() {
        renderAssetsTable();
    });
}

// 渲染负债表格
function renderLiabilitiesTable() {
    const liabilitiesTableBody = document.getElementById('liabilitiesTableBody');
    liabilitiesTableBody.innerHTML = '';

    if (liabilities.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = '<td colspan="8" style="text-align: center;">暂无负债</td>';
        liabilitiesTableBody.appendChild(emptyRow);
        return;
    }

    // 获取当前选择的年月
    const selectedYearMonth = document.getElementById('liabilityYearMonthFilter').value;
    
    // 筛选负债
    let filteredLiabilities = liabilities;
    if (selectedYearMonth !== 'all') {
        const [year, month] = selectedYearMonth.split('-');
        filteredLiabilities = liabilities.filter(liability => {
            const updatedDate = new Date(liability.updatedAt);
            return updatedDate.getFullYear().toString() === year && 
                   (updatedDate.getMonth() + 1).toString().padStart(2, '0') === month;
        });
    }

    // 按金额倒序排序
    const sortedLiabilities = [...filteredLiabilities].sort((a, b) => b.amount - a.amount);

    sortedLiabilities.forEach(liability => {
        const typeText = liability.type === 'longTerm' ? '长期负债' : liability.type === 'mediumTerm' ? '中期负债' : '短期负债';
        const typeClass = liability.type;
        const interestRateClass = liability.interestRate > 10 ? 'high' : liability.interestRate > 5 ? 'medium' : 'low';
        const termText = liability.term + (liability.termUnit === 'month' ? '个月' : '年');
        const updatedDate = new Date(liability.updatedAt);
        const updatedYearMonth = `${updatedDate.getFullYear()}-${(updatedDate.getMonth() + 1).toString().padStart(2, '0')}`;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${liability.name}</td>
            <td><span class="liability-type ${typeClass}">${typeText}</span></td>
            <td>¥${(liability.amount / 10000).toFixed(2)}万</td>
            <td class="interest-rate ${interestRateClass}">${liability.interestRate}%</td>
            <td>${termText}</td>
            <td>¥${liability.monthlyPayment}</td>
            <td>${updatedYearMonth}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn" onclick="editLiability('${liability.id}')">✏️</button>
                    <button class="action-btn" onclick="deleteLiability('${liability.id}')">🗑️</button>
                </div>
            </td>
        `;
        liabilitiesTableBody.appendChild(row);
    });
}

// 负债管理模块初始化
function initLiabilitiesModule() {
    // 初始化负债表单
    document.getElementById('addLiabilityBtn').addEventListener('click', toggleLiabilityForm);
    document.getElementById('cancelLiabilityFormBtn').addEventListener('click', toggleLiabilityForm);
    document.getElementById('liabilityForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addLiability();
    });
    document.getElementById('sortByAmountBtn').addEventListener('click', sortLiabilitiesByAmount);

    // 初始化年月选择器
    initLiabilityYearMonthSelector();

    // 渲染负债表格和统计数据
    renderLiabilitiesTable();
    updateLiabilitiesStats();
}

// 处理保单文件上传预览
function handleInsuranceFileUpload(e) {
    const file = e.target.files[0];
    if (file) {
        const preview = document.getElementById('insuranceFilePreview');
        preview.innerHTML = '';
        
        // 创建文件预览
        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        fileItem.innerHTML = `
            <span>${file.name}</span>
            <button class="btn btn-sm" onclick="viewInsuranceFile('${file.name}')">查看</button>
            <button class="btn btn-sm" onclick="removeInsuranceFile()">移除</button>
        `;
        preview.appendChild(fileItem);
    }
}

// 移除保单文件
function removeInsuranceFile() {
    document.getElementById('insuranceFileUpload').value = '';
    document.getElementById('insuranceFilePreview').innerHTML = '';
}

// 查看保单文件
function viewInsuranceFile(fileName) {
    // 这里可以实现文件查看逻辑
    if (fileName) {
        // 实际项目中可以使用文件阅读器或新窗口打开文件
        // 暂时使用alert显示文件名
        alert('查看文件: ' + fileName);
    }
}

// 添加或编辑保单
function addInsurance() {
    const id = currentEditInsuranceId || Date.now().toString();
    const name = document.getElementById('insuranceName').value;
    const category = document.getElementById('insuranceCategory').value;
    const company = document.getElementById('insuranceCompany').value;
    const holder = document.getElementById('insuranceHolder').value;
    const insured = document.getElementById('insuranceInsured').value;
    const amount = parseFloat(document.getElementById('insuranceAmount').value) || 0;
    const premium = parseFloat(document.getElementById('insurancePremium').value) || 0;
    const paymentYears = parseInt(document.getElementById('insurancePaymentYears').value) || 0;
    const term = document.getElementById('insuranceTerm').value;
    const renewalDate = document.getElementById('insuranceRenewalDate').value;
    const beneficiary = document.getElementById('insuranceBeneficiary').value;
    const autoRenew = document.getElementById('insuranceAutoRenew').value;
    const purchaseChannel = document.getElementById('insurancePurchaseChannel').value;
    const status = document.getElementById('insuranceStatus').value;
    const description = document.getElementById('insuranceDescription').value;
    
    // 处理文件上传
    const fileInput = document.getElementById('insuranceFileUpload');
    const file = fileInput.files[0];
    let fileUrl = '';
    
    if (file) {
        // 这里可以实现文件上传逻辑，暂时使用文件名作为标识
        fileUrl = file.name;
    } else if (currentEditInsuranceId) {
        // 如果是编辑模式且没有上传新文件，保留原有文件信息
        const existingInsurance = insurances.find(i => i.id === currentEditInsuranceId);
        if (existingInsurance) {
            fileUrl = existingInsurance.fileUrl;
        }
    }
    
    const insurance = {
        id,
        name,
        category,
        company,
        holder,
        insured,
        amount,
        premium,
        paymentYears,
        term,
        renewalDate,
        beneficiary,
        autoRenew,
        purchaseChannel,
        status,
        description,
        fileUrl,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    if (currentEditInsuranceId) {
        // 编辑现有保单
        const insuranceIndex = insurances.findIndex(i => i.id === currentEditInsuranceId);
        if (insuranceIndex !== -1) {
            insurances[insuranceIndex] = insurance;
        }
        currentEditInsuranceId = null;
    } else {
        // 添加新保单
        insurances.push(insurance);
    }
    
    saveInsurances();
    renderInsuranceTable();
    // 更新保险概览图
    renderInsuranceOverview();
    
    // 关闭表单
    document.getElementById('insuranceFormContainer').style.display = 'none';
    document.getElementById('insuranceForm').reset();
    document.getElementById('insuranceFilePreview').innerHTML = '';
    
    // 同步保单到期到代办事项
    syncInsuranceTodos();
}

// 编辑保单
function editInsurance(id) {
    const insurance = insurances.find(i => i.id === id);
    if (insurance) {
        currentEditInsuranceId = id;
        document.getElementById('insuranceName').value = insurance.name;
        document.getElementById('insuranceCategory').value = insurance.category;
        document.getElementById('insuranceCompany').value = insurance.company;
        document.getElementById('insuranceHolder').value = insurance.holder;
        document.getElementById('insuranceInsured').value = insurance.insured;
        document.getElementById('insuranceAmount').value = insurance.amount;
        document.getElementById('insurancePremium').value = insurance.premium;
        document.getElementById('insurancePaymentYears').value = insurance.paymentYears || '';
        document.getElementById('insuranceTerm').value = insurance.term || '';
        document.getElementById('insuranceRenewalDate').value = insurance.renewalDate || '';
        document.getElementById('insuranceBeneficiary').value = insurance.beneficiary || '';
        document.getElementById('insuranceAutoRenew').value = insurance.autoRenew || 'no';
        document.getElementById('insurancePurchaseChannel').value = insurance.purchaseChannel || '';
        document.getElementById('insuranceStatus').value = insurance.status;
        document.getElementById('insuranceDescription').value = insurance.description;
        
        // 显示文件预览
        const preview = document.getElementById('insuranceFilePreview');
        preview.innerHTML = '';
        if (insurance.fileUrl) {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            fileItem.innerHTML = `
                <span>${insurance.fileUrl}</span>
                <button class="btn btn-sm" onclick="removeInsuranceFile()">移除</button>
            `;
            preview.appendChild(fileItem);
        }
        
        document.getElementById('insuranceFormContainer').style.display = 'block';
    }
}

// 删除保单
function deleteInsurance(id) {
    if (confirm('确定要删除这份保单吗？')) {
        insurances = insurances.filter(i => i.id !== id);
        saveInsurances();
        renderInsuranceTable();
        // 更新保险概览图
        renderInsuranceOverview();
    }
}

// 渲染保险表格
function renderInsuranceTable() {
    const insuranceTableBody = document.getElementById('insuranceTableBody');
    insuranceTableBody.innerHTML = '';
    
    if (insurances.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = '<td colspan="16" style="text-align: center;">暂无保单数据</td>';
        insuranceTableBody.appendChild(emptyRow);
        return;
    }
    
    // 如果是首次渲染，默认按照被保险人排序
    if (insuranceSortField === 'insured' && insuranceSortDirection === 'asc') {
        // 被保险人的排序顺序
        const insuredOrder = ['本人', '配偶', '女儿', '爸爸', '妈妈', '公公', '婆婆'];
        insurances.sort((a, b) => {
            const indexA = insuredOrder.indexOf(a.insured);
            const indexB = insuredOrder.indexOf(b.insured);
            if (indexA === -1 && indexB === -1) return 0;
            if (indexA === -1) return 1;
            if (indexB === -1) return -1;
            return indexA - indexB;
        });
    }
    
    insurances.forEach((insurance, index) => {
        const row = document.createElement('tr');
        const statusText = insurance.status === 'active' ? '有效' : insurance.status === 'expired' ? '已过期' : '已取消';
        // 为被保险人和投保人设置颜色
        function getMemberColor(member) {
            // 从familyMembers数组中查找对应的成员颜色
            const familyMember = familyMembers.find(m => m.name === member);
            if (familyMember) {
                return { bgColor: familyMember.bgColor, textColor: familyMember.textColor };
            }
            // 如果找不到，使用默认颜色
            return { bgColor: 'rgb(224, 242, 241)', textColor: 'rgb(0, 105, 92)' };
        }
        
        const insuredColor = getMemberColor(insurance.insured);
        const holderColor = getMemberColor(insurance.holder);
        
        // 获取保险类型的颜色
        const category = insuranceCategories.find(cat => cat.name === insurance.category);
        const categoryBgColor = category ? (category.bgColor || category.color) : '#3498db';
        const categoryTextColor = category ? category.textColor : 'white';
        
        row.innerHTML = `
            <td class="col-basic">${index + 1}</td>
            <td class="col-basic"><span class="member-tag" style="background-color: ${insuredColor.bgColor}; color: ${insuredColor.textColor}; padding: 4px 12px; border-radius: 12px;">${insurance.insured}</span></td>
            <td class="col-basic">${insurance.name}</td>
            <td class="col-basic"><span class="category-tag" style="background-color: ${categoryBgColor}; color: ${categoryTextColor}; padding: 4px 12px; border-radius: 12px;">${insurance.category}</span></td>
            <td class="col-basic">¥${insurance.premium.toFixed(2)}</td>
            <td class="col-basic">${insurance.renewalDate || '-'}</td>
            <td class="col-details">${insurance.paymentYears || '-'}</td>
            <td class="col-details">${insurance.term || '-'}</td>
            <td class="col-details">¥${insurance.amount.toFixed(2)}</td>
            <td class="col-details"><span class="member-tag" style="background-color: ${holderColor.bgColor}; color: ${holderColor.textColor}; padding: 4px 12px; border-radius: 12px;">${insurance.holder}</span></td>
            <td class="col-details">${insurance.company}</td>
            <td class="col-details">${insurance.beneficiary || '-'}</td>
            <td class="col-basic">${insurance.autoRenew === 'yes' ? '是' : '<span style="background-color: rgb(255, 235, 238); color: rgb(200, 30, 60); padding: 4px 12px; border-radius: 12px;">否</span>'}</td>
            <td class="col-details">${insurance.purchaseChannel || '-'}</td>
            <td class="col-details">${insurance.description || '-'}</td>
            <td class="col-basic">
                <div class="action-buttons">
                    ${insurance.fileUrl ? `<button class="action-btn" onclick="viewInsuranceFile('${insurance.fileUrl}')">📄</button>` : ''}
                    <button class="action-btn" onclick="editInsurance('${insurance.id}')">✏️</button>
                    <button class="action-btn" onclick="deleteInsurance('${insurance.id}')">🗑️</button>
                </div>
            </td>
        `;
        insuranceTableBody.appendChild(row);
    });
}

// 切换保险表格详情列的显示
function toggleInsuranceDetails() {
    const detailsCols = document.querySelectorAll('#insuranceTable .col-details');
    const btn = document.getElementById('toggleInsuranceDetailsBtn');
    const isHidden = detailsCols.length > 0 && detailsCols[0].style.display === 'none';
    
    if (isHidden) {
        detailsCols.forEach(col => col.style.display = '');
        btn.textContent = '收起详情';
    } else {
        detailsCols.forEach(col => col.style.display = 'none');
        btn.textContent = '展开详情';
    }
}

// 下载保险模板
function downloadInsuranceTemplate() {
    const ws = XLSX.utils.json_to_sheet([
        {
            '被保险人': '本人',
            '保险名': '示例保单',
            '保险类型': '人寿保险',
            '保费': 5000,
            '续保时间': '2027-01-01',
            '缴费年限': 20,
            '保障期限': '终身',
            '保额': 1000000,
            '投保人': '本人',
            '保险公司': '中国人寿',
            '受益人': '配偶',
            '自动续保': '是',
            '购买渠道': '线上',
            '备注': '示例备注'
        }
    ]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '保单模板');
    XLSX.writeFile(wb, '保单模板.xlsx');
}

// 导入保险数据
function importInsurances() {
    const importType = prompt('请选择导入方式:\n1. 覆盖原有数据\n2. 追加数据\n\n输入数字 1 或 2');
    if (!importType || (importType !== '1' && importType !== '2')) {
        return;
    }

    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.xlsx, .xls';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const data = new Uint8Array(e.target.result);
                    const workbook = XLSX.read(data, { type: 'array' });
                    const firstSheetName = workbook.SheetNames[0];
                    const worksheet = workbook.Sheets[firstSheetName];
                    const jsonData = XLSX.utils.sheet_to_json(worksheet);

                    // 处理导入的数据
                    const importedInsurances = jsonData.map(item => {
                        // 处理Excel日期格式（序列号）
                        let renewalDate = item['续保时间'] || '';
                        if (renewalDate && typeof renewalDate === 'number') {
                            // Excel日期序列号转换为JavaScript日期
                            const excelDate = renewalDate;
                            const date = new Date((excelDate - 25569) * 86400 * 1000);
                            renewalDate = date.toISOString().split('T')[0];
                        } else if (renewalDate && typeof renewalDate === 'string' && !isNaN(renewalDate)) {
                            // 字符串形式的数字日期
                            const excelDate = parseFloat(renewalDate);
                            const date = new Date((excelDate - 25569) * 86400 * 1000);
                            renewalDate = date.toISOString().split('T')[0];
                        }

                        return {
                            id: Date.now().toString() + Math.random().toString(),
                            name: item['保险名'] || '',
                            category: item['保险类型'] || '其他',
                            company: item['保险公司'] || '',
                            holder: item['投保人'] || '本人',
                            insured: item['被保险人'] || '本人',
                            amount: parseFloat(item['保额']) || 0,
                            premium: parseFloat(item['保费']) || 0,
                            paymentYears: item['缴费年限'] || '',
                            term: item['保障期限'] || '',
                            renewalDate: renewalDate,
                            beneficiary: item['受益人'] || '',
                            autoRenew: item['自动续保'] === '是' ? 'yes' : 'no',
                            purchaseChannel: item['购买渠道'] || '',
                            status: 'active', // 默认为有效
                            description: item['备注'] || '',
                            fileUrl: '',
                            createdAt: new Date().toISOString(),
                            updatedAt: new Date().toISOString()
                        };
                    });

                    // 自动添加新的分类和家庭成员
                    importedInsurances.forEach(insurance => {
                        if (insurance.category && !insuranceCategories.some(cat => cat.name === insurance.category)) {
                            // 使用自动配色函数
                            const colors = getCategoryColor(insurance.category);
                            insuranceCategories.push({ name: insurance.category, color: colors.textColor, bgColor: colors.bgColor, textColor: colors.textColor });
                        }
                        if (insurance.holder && !familyMembers.some(member => member.name === insurance.holder)) {
                            // 为新成员生成默认颜色
                            const colors = getCategoryColor(insurance.holder);
                            familyMembers.push({
                                name: insurance.holder,
                                bgColor: colors.bgColor,
                                textColor: colors.textColor
                            });
                        }
                        if (insurance.insured && !familyMembers.some(member => member.name === insurance.insured)) {
                            // 为新成员生成默认颜色
                            const colors = getCategoryColor(insurance.insured);
                            familyMembers.push({
                                name: insurance.insured,
                                bgColor: colors.bgColor,
                                textColor: colors.textColor
                            });
                        }
                    });

                    // 保存导入的数据
                    if (importType === '1') {
                        // 覆盖原有数据
                        insurances = importedInsurances;
                    } else {
                        // 追加数据
                        insurances = [...insurances, ...importedInsurances];
                    }

                    saveInsurances();
                    saveInsuranceCategories();
                    saveFamilyMembers();
                    renderInsuranceCategories();
                    renderFamilyMembers();
                    renderInsuranceTable();
                    renderInsuranceOverview();
                    // 确保详情列是收起的状态
                    const detailsCols = document.querySelectorAll('#insuranceTable .col-details');
                    detailsCols.forEach(col => col.style.display = 'none');
                    document.getElementById('toggleInsuranceDetailsBtn').textContent = '展开详情';
                    alert('导入成功！');
                } catch (error) {
                    console.error('导入失败:', error);
                    alert('导入失败，请检查文件格式是否正确。');
                }
            };
            reader.readAsArrayBuffer(file);
        }
    };
    input.click();
}

// 导出保险数据
function exportInsurances() {
    const exportData = insurances.map((insurance, index) => ({
        '序号': index + 1,
        '被保险人': insurance.insured,
        '保险名': insurance.name,
        '保险类型': insurance.category,
        '保费': insurance.premium,
        '续保时间': insurance.renewalDate,
        '缴费年限': insurance.paymentYears,
        '保障期限': insurance.term,
        '保额': insurance.amount,
        '投保人': insurance.holder,
        '保险公司': insurance.company,
        '受益人': insurance.beneficiary,
        '自动续保': insurance.autoRenew === 'yes' ? '是' : '否',
        '购买渠道': insurance.purchaseChannel,
        '备注': insurance.description
    }));

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '保单明细');
    
    // 添加当天日期到文件名
    const today = new Date().toISOString().split('T')[0];
    XLSX.writeFile(wb, `保单明细_${today}.xlsx`);
}

// 为保险文件输入添加事件监听器
function setupInsuranceEventListeners() {
    document.getElementById('insuranceFileUpload').addEventListener('change', handleInsuranceFileUpload);
}

// 同步保单到期的代办事项
function syncInsuranceTodos() {
    // 遍历所有保单
    insurances.forEach(insurance => {
        // 只有当续期时间存在时才同步
        if (insurance.renewalDate) {
            // 检查是否已经存在对应的代办事项
            const existingTodo = todos.find(todo => 
                todo.category === '财务' && 
                todo.title === '保险到期' && 
                todo.date === insurance.renewalDate && 
                todo.description === `${insurance.insured}-${insurance.category}`
            );
            
            if (!existingTodo) {
                // 创建新的代办事项
                const todo = {
                    id: Date.now().toString() + Math.random().toString(),
                    date: insurance.renewalDate,
                    category: '财务', // 分类改为财务
                    title: '保险到期',
                    description: `${insurance.insured}-${insurance.category}`,
                    syncStatus: 'synced', // 同步数据标记
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                };
                todos.push(todo);
            } else if (existingTodo.syncStatus !== 'synced' || existingTodo.category !== '财务') {
                // 如果已存在但状态不是同步或分类不是财务，更新状态和分类
                existingTodo.syncStatus = 'synced';
                existingTodo.category = '财务';
                existingTodo.updatedAt = new Date().toISOString();
            }
        }
    });
    
    // 保存并更新表格
    saveTodos();
    renderTodoTable();
}

// 排序保险数据
function sortInsurances(field) {
    // 如果点击的是当前排序字段，则切换排序方向
    if (insuranceSortField === field) {
        insuranceSortDirection = insuranceSortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        // 否则，设置新的排序字段和默认排序方向
        insuranceSortField = field;
        insuranceSortDirection = 'asc';
    }
    
    // 被保险人的排序顺序
    const insuredOrder = ['本人', '配偶', '女儿', '爸爸', '妈妈', '公公', '婆婆'];
    
    insurances.sort((a, b) => {
        if (field === 'insured') {
            // 按照被保险人的特定顺序排序
            const indexA = insuredOrder.indexOf(a.insured);
            const indexB = insuredOrder.indexOf(b.insured);
            if (indexA === -1 && indexB === -1) return 0;
            if (indexA === -1) return 1;
            if (indexB === -1) return -1;
            return insuranceSortDirection === 'asc' ? indexA - indexB : indexB - indexA;
        } else if (field === 'name') {
            // 按照保险名排序
            return insuranceSortDirection === 'asc' ? 
                a.name.localeCompare(b.name) : 
                b.name.localeCompare(a.name);
        } else if (field === 'renewalDate') {
            // 按照续保时间排序
            const dateA = a.renewalDate ? new Date(a.renewalDate) : new Date(0);
            const dateB = b.renewalDate ? new Date(b.renewalDate) : new Date(0);
            return insuranceSortDirection === 'asc' ? 
                dateA - dateB : 
                dateB - dateA;
        }
        return 0;
    });
    
    renderInsuranceTable();
    // 确保详情列保持原有的显示状态
    const detailsCols = document.querySelectorAll('#insuranceTable .col-details');
    const btn = document.getElementById('toggleInsuranceDetailsBtn');
    const isHidden = detailsCols.length > 0 && detailsCols[0].style.display === 'none';
    
    if (isHidden) {
        detailsCols.forEach(col => col.style.display = 'none');
        btn.textContent = '展开详情';
    }
}

// 同步存款到期的代办事项
function syncDepositTodos() {
    // 遍历所有存款
    deposits.forEach(deposit => {
        // 检查是否已经存在对应的代办事项
        const existingTodo = todos.find(todo => 
            (todo.category === '财务' || todo.category === '存款') && 
            todo.title === '存款到期' && 
            todo.date === deposit.endDate && 
            todo.description === `${deposit.bankName}-${deposit.category}-${deposit.totalAmount.toFixed(2)}`
        );
        
        if (!existingTodo) {
            // 创建新的代办事项
            const todo = {
                id: Date.now().toString() + Math.random().toString(),
                date: deposit.endDate,
                category: '财务', // 默认分类为财务
                title: '存款到期',
                description: `${deposit.bankName}-${deposit.category}-${deposit.totalAmount.toFixed(2)}`,
                syncStatus: 'synced', // 同步数据标记
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            todos.push(todo);
        } else if (existingTodo.syncStatus !== 'synced' || existingTodo.description !== `${deposit.bankName}-${deposit.category}-${deposit.totalAmount.toFixed(2)}`) {
            // 如果已存在但状态不是同步或描述不匹配，更新状态和描述
            existingTodo.syncStatus = 'synced';
            existingTodo.description = `${deposit.bankName}-${deposit.category}-${deposit.totalAmount.toFixed(2)}`;
            existingTodo.updatedAt = new Date().toISOString();
        }
    });
    
    // 保存并更新表格
    saveTodos();
    renderTodoTable();
}



// 切换下拉菜单
function toggleDropdown(id) {
    const dropdown = document.getElementById(`dropdown-${id}`);
    if (dropdown) {
        dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
    }
}

// 点击页面其他地方关闭下拉菜单
document.addEventListener('click', function(e) {
    if (!e.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
            menu.style.display = 'none';
        });
    }
});

// 日历视图相关函数
let todoCalendarYear = new Date().getFullYear();
let todoCalendarMonth = new Date().getMonth();

// 切换待办事项视图
// 移除视图切换功能，默认同时显示日历和表格视图
function switchTodoView() {
    // 确保两个视图都显示
    const tableContainer = document.querySelector('.table-container');
    const calendarView = document.getElementById('todoCalendarView');
    tableContainer.style.display = 'block';
    calendarView.style.display = 'block';
    renderCalendar();
    renderTodos();
}

// 渲染日历
function renderCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    const currentMonthYear = document.getElementById('currentMonthYear');
    
    // 设置当前月份和年份
    const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    currentMonthYear.textContent = `${todoCalendarYear}年${months[todoCalendarMonth]}`;
    
    // 获取当月第一天
    const firstDay = new Date(todoCalendarYear, todoCalendarMonth, 1);
    // 获取当月天数
    const daysInMonth = new Date(todoCalendarYear, todoCalendarMonth + 1, 0).getDate();
    // 获取当月第一天是星期几 (0=星期日, 1=星期一, ..., 6=星期六)
    let startDay = firstDay.getDay();
    // 将星期日(0)转换为7，使其排在星期六(6)之后
    if (startDay === 0) startDay = 7;
    
    // 清空日历网格
    calendarGrid.innerHTML = '';
    
    // 添加星期标题行（星期一作为第一个）
    const weekDays = ['一', '二', '三', '四', '五', '六', '日'];
    weekDays.forEach((day, index) => {
        const headerCell = document.createElement('div');
        headerCell.className = 'calendar-day-header';
        headerCell.textContent = `周${day}`;
        calendarGrid.appendChild(headerCell);
    });
    
    // 添加上个月的日期
    const prevMonthDays = new Date(todoCalendarYear, todoCalendarMonth, 0).getDate();
    // 从星期一开始填充，所以startDay表示第一天前面需要填充的天数
    for (let i = startDay - 1; i >= 1; i--) {
        const day = document.createElement('div');
        day.className = 'calendar-day other-month';
        day.innerHTML = `<div class="day-number">${prevMonthDays - i + 1}</div>`;
        // 其他月份的日期不可点击
        day.style.cursor = 'default';
        calendarGrid.appendChild(day);
    }
    
    // 添加当月的日期
    const today = new Date();
    const isToday = (day) => today.getDate() === day && today.getMonth() === todoCalendarMonth && today.getFullYear() === todoCalendarYear;
    
    for (let i = 1; i <= daysInMonth; i++) {
        const day = document.createElement('div');
        day.className = `calendar-day ${isToday(i) ? 'today' : ''}`;
        day.innerHTML = `<div class="day-number">${i}</div><div class="todo-items" id="todo-${todoCalendarYear}-${todoCalendarMonth + 1}-${i}"></div>`;
        // 添加点击事件，用于添加待办事项
        day.addEventListener('click', function() {
            const date = new Date(todoCalendarYear, todoCalendarMonth, i);
            const dateString = date.toISOString().split('T')[0];
            addTodoFromCalendar(dateString);
        });
        calendarGrid.appendChild(day);
    }
    
    // 添加下个月的日期，填充剩余的格子
    const totalCells = startDay - 1 + daysInMonth; // 已使用的格子数
    const remainingCells = 7 - (totalCells % 7); // 剩余需要填充的格子
    const nextMonthDays = 7 - remainingCells === 7 ? 0 : remainingCells;
    for (let i = 1; i <= nextMonthDays; i++) {
        const day = document.createElement('div');
        day.className = 'calendar-day other-month';
        day.innerHTML = `<div class="day-number">${i}</div>`;
        // 其他月份的日期不可点击
        day.style.cursor = 'default';
        calendarGrid.appendChild(day);
    }
    
    // 添加待办事项
    addTodosToCalendar();
}

// 向日历中添加待办事项
function addTodosToCalendar() {
    // 清空所有待办事项
    document.querySelectorAll('.todo-items').forEach(el => el.innerHTML = '');
    
    // 过滤待办事项
    const categoryFilter = document.getElementById('todoCategoryFilter').value;
    const syncFilter = document.getElementById('todoSyncFilter').value;
    
    let filteredTodos = todos;
    if (categoryFilter !== 'all') {
        filteredTodos = filteredTodos.filter(todo => todo.category === categoryFilter);
    }
    if (syncFilter !== 'all') {
        filteredTodos = filteredTodos.filter(todo => {
            if (syncFilter === 'synced') return todo.synced === true;
            if (syncFilter === 'manual') return todo.synced !== true;
            return true;
        });
    }
    
    // 添加待办事项到日历
    filteredTodos.forEach(todo => {
        const date = new Date(todo.date);
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate();
        
        // 只添加当前月份的待办事项
        if (year === todoCalendarYear && month === todoCalendarMonth + 1) {
            const todoContainer = document.getElementById(`todo-${year}-${month}-${day}`);
            if (todoContainer) {
                const todoItem = document.createElement('div');
                todoItem.className = `todo-item ${todo.completed ? 'finished' : ''}`;
                
                // 获取分类颜色
                const category = todoCategories.find(cat => cat.name === todo.category);
                const bgColor = category ? category.bgColor : '#f0f0f0';
                const textColor = category ? category.textColor : '#333';
                
                todoItem.style.backgroundColor = bgColor;
                todoItem.style.color = textColor;
                todoItem.textContent = todo.title;
                todoContainer.appendChild(todoItem);
            }
        }
    });
}

// 切换月份
function changeMonth(direction) {
    todoCalendarMonth += direction;
    if (todoCalendarMonth < 0) {
        todoCalendarMonth = 11;
        todoCalendarYear--;
    } else if (todoCalendarMonth > 11) {
        todoCalendarMonth = 0;
        todoCalendarYear++;
    }
    renderCalendar();
}

// 从日历添加待办事项
function addTodoFromCalendar(dateString) {
    // 打开待办事项表单
    document.getElementById('todoFormContainer').style.display = 'block';
    // 清空表单
    document.getElementById('todoId').value = '';
    document.getElementById('todoTitle').value = '';
    document.getElementById('todoDescription').value = '';
    // 设置日期
    document.getElementById('todoDate').value = dateString;
    // 聚焦到标题输入框
    document.getElementById('todoTitle').focus();
}

// 计算保险统计数据
function calculateInsuranceStats() {
    const total = insurances.length;
    const annualPremium = insurances.reduce((sum, insurance) => {
        return sum + (parseFloat(insurance.premium) || 0);
    }, 0);
    
    // 保险类型映射
    const categoryMap = {
        '医保': '医保',
        '意外险': '意外',
        '医疗险': '医疗',
        '重疾险': '重疾',
        '寿险': '寿险'
    };
    
    // 按家庭成员和保险类型统计（数量和金额）
    const stats = {};
    familyMembers.forEach(member => {
        const memberName = member.name || member;
        stats[memberName] = {
            医保: { count: 0, amount: 0 },
            意外: { count: 0, amount: 0 },
            医疗: { count: 0, amount: 0 },
            重疾: { count: 0, amount: 0 },
            寿险: { count: 0, amount: 0 },
            其他: { count: 0, amount: 0 }
        };
    });
    
    // 计算横向汇总（按保险类型）
    const categoryTotals = {
        医保: { count: 0, amount: 0 },
        意外: { count: 0, amount: 0 },
        医疗: { count: 0, amount: 0 },
        重疾: { count: 0, amount: 0 },
        寿险: { count: 0, amount: 0 },
        其他: { count: 0, amount: 0 }
    };
    
    insurances.forEach(insurance => {
        const member = insurance.insured;
        const category = insurance.category;
        const premium = parseFloat(insurance.premium) || 0;
        if (stats[member]) {
            // 映射保险类型到概览分类
            const mappedCategory = categoryMap[category] || '其他';
            stats[member][mappedCategory].count++;
            stats[member][mappedCategory].amount += premium;
            // 累加横向汇总
            categoryTotals[mappedCategory].count++;
            categoryTotals[mappedCategory].amount += premium;
        }
    });
    
    // 计算纵向汇总（按家庭成员）
    const memberTotals = {};
    familyMembers.forEach(member => {
        const memberName = member.name || member;
        memberTotals[memberName] = {
            count: 0,
            amount: 0
        };
        Object.keys(stats[memberName]).forEach(category => {
            memberTotals[memberName].count += stats[memberName][category].count;
            memberTotals[memberName].amount += stats[memberName][category].amount;
        });
    });
    
    // 确定实际有保单的分类
    const activeCategories = [];
    const allCategories = ['医保', '意外', '医疗', '重疾', '寿险', '其他'];
    allCategories.forEach(category => {
        if (categoryTotals[category].count > 0) {
            activeCategories.push(category);
        }
    });
    
    return { total, annualPremium, stats, categoryTotals, memberTotals, activeCategories };
}

// 渲染保险概览图
function renderInsuranceOverview() {
    const { total, annualPremium, stats, categoryTotals, memberTotals, activeCategories } = calculateInsuranceStats();
    
    // 更新总数和保费
    document.getElementById('insuranceTotal').textContent = total;
    document.getElementById('insuranceAnnualPremium').textContent = `¥${annualPremium.toFixed(2)}`;
    
    // 更新表格头部
    const tableHeader = document.querySelector('.insurance-grid thead tr');
    tableHeader.innerHTML = '';
    
    // 添加空单元格
    const emptyCell = document.createElement('th');
    emptyCell.className = 'cell empty';
    tableHeader.appendChild(emptyCell);
    
    // 添加分类头部
    activeCategories.forEach(category => {
        const categoryCell = document.createElement('th');
        categoryCell.className = 'cell header';
        categoryCell.textContent = category;
        tableHeader.appendChild(categoryCell);
    });
    
    // 添加总计头部
    const totalHeaderCell = document.createElement('th');
    totalHeaderCell.className = 'cell header';
    totalHeaderCell.textContent = '总计';
    tableHeader.appendChild(totalHeaderCell);
    
    // 渲染网格
    const gridBody = document.getElementById('insuranceGridBody');
    gridBody.innerHTML = '';
    
    familyMembers.forEach(member => {
        const memberName = member.name || member;
        const row = document.createElement('tr');
        row.className = 'grid-row';
        
        // 家庭成员名称
        const nameCell = document.createElement('td');
        nameCell.className = 'cell';
        nameCell.textContent = memberName;
        row.appendChild(nameCell);
        
        // 保险类型数量和金额
        activeCategories.forEach(category => {
            const cell = document.createElement('td');
            cell.className = 'cell';
            const { count, amount } = stats[memberName][category];
            if (count > 0) {
                const countElement = document.createElement('div');
                countElement.className = 'insurance-count';
                countElement.textContent = count;
                cell.appendChild(countElement);
                
                const amountElement = document.createElement('div');
                amountElement.className = 'insurance-amount';
                amountElement.textContent = `¥${amount.toFixed(2)}`;
                cell.appendChild(amountElement);
            }
            row.appendChild(cell);
        });
        
        // 纵向汇总（个人总计）
        const totalCell = document.createElement('td');
        totalCell.className = 'cell';
        totalCell.style.fontWeight = 'bold';
        const { count: memberCount, amount: memberAmount } = memberTotals[memberName];
        if (memberCount > 0) {
            const countElement = document.createElement('div');
            countElement.className = 'insurance-count';
            countElement.textContent = memberCount;
            totalCell.appendChild(countElement);
            
            const amountElement = document.createElement('div');
            amountElement.className = 'insurance-amount';
            amountElement.textContent = `¥${memberAmount.toFixed(2)}`;
            totalCell.appendChild(amountElement);
        }
        row.appendChild(totalCell);
        
        gridBody.appendChild(row);
    });
    
    // 横向汇总行（类型总计）
    const totalRow = document.createElement('tr');
    totalRow.className = 'grid-row';
    totalRow.style.fontWeight = 'bold';
    
    // 总计标题
    const totalTitleCell = document.createElement('td');
    totalTitleCell.className = 'cell';
    totalTitleCell.textContent = '总计';
    totalRow.appendChild(totalTitleCell);
    
    // 各类型总计
    activeCategories.forEach(category => {
        const cell = document.createElement('td');
        cell.className = 'cell';
        const { count, amount } = categoryTotals[category];
        if (count > 0) {
            const countElement = document.createElement('div');
            countElement.className = 'insurance-count';
            countElement.textContent = count;
            cell.appendChild(countElement);
            
            const amountElement = document.createElement('div');
            amountElement.className = 'insurance-amount';
            amountElement.textContent = `¥${amount.toFixed(2)}`;
            cell.appendChild(amountElement);
        }
        totalRow.appendChild(cell);
    });
    
    // 总计的总计
    const grandTotalCell = document.createElement('td');
    grandTotalCell.className = 'cell';
    grandTotalCell.style.fontWeight = 'bold';
    const grandTotalCount = Object.values(memberTotals).reduce((sum, member) => sum + member.count, 0);
    const grandTotalAmount = Object.values(memberTotals).reduce((sum, member) => sum + member.amount, 0);
    if (grandTotalCount > 0) {
        const countElement = document.createElement('div');
        countElement.className = 'insurance-count';
        countElement.textContent = grandTotalCount;
        grandTotalCell.appendChild(countElement);
        
        const amountElement = document.createElement('div');
        amountElement.className = 'insurance-amount';
        amountElement.textContent = `¥${grandTotalAmount.toFixed(2)}`;
        grandTotalCell.appendChild(amountElement);
    }
    totalRow.appendChild(grandTotalCell);
    
    gridBody.appendChild(totalRow);
}

// 资产盘点功能
let accounts = JSON.parse(localStorage.getItem('assetInventoryAccounts')) || [];
let currentAccount = null;
let currentPlatform = null;
let productCategories = JSON.parse(localStorage.getItem('assetInventoryCategories')) || [];

// 初始化默认账户
function initAssetInventory() {
    // 检查并迁移旧数据结构
    if (accounts.length > 0) {
        accounts.forEach(account => {
            // 如果账户有products属性但没有platforms属性，进行迁移
            if (account.products && !account.platforms) {
                // 创建一个默认平台
                const defaultPlatform = {
                    id: Date.now().toString(),
                    name: '默认平台',
                    products: account.products.map(product => {
                        // 为每个产品添加categoryId
                        if (!product.categoryId && productCategories.length > 0) {
                            product.categoryId = productCategories[0].id;
                        }
                        return product;
                    })
                };
                account.platforms = [defaultPlatform];
                delete account.products;
            }
        });
        localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
    } else {
        // 初始化默认账户
        accounts = [
            { id: '1', name: '金融资产', platforms: [] },
            { id: '2', name: '负债', platforms: [] },
            { id: '3', name: '固定资产', platforms: [] },
            { id: '4', name: '应收款', platforms: [] }
        ];
        localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
    }
    
    if (productCategories.length === 0) {
        productCategories = [
            { id: '1', name: '现金' },
            { id: '2', name: '股票' },
            { id: '3', name: '基金' },
            { id: '4', name: '债券' },
            { id: '5', name: '房产' },
            { id: '6', name: '车辆' }
        ];
        localStorage.setItem('assetInventoryCategories', JSON.stringify(productCategories));
    }
    
    renderAccounts();
}

// 切换账户设置显示/隐藏
function toggleAccountSettings() {
    const accountActions = document.getElementById('accountActions');
    if (accountActions) {
        if (accountActions.style.display === 'none' || accountActions.style.display === '') {
            accountActions.style.display = 'block';
            // 渲染账户设置网格
            renderAccountSettings();
        } else {
            accountActions.style.display = 'none';
        }
    }
}

// 渲染账户设置网格
function renderAccountSettings() {
    const gridContainer = document.getElementById('accountsGrid');
    if (!gridContainer) return;
    
    gridContainer.innerHTML = '';
    accounts.forEach(account => {
        const settingCard = document.createElement('div');
        settingCard.className = 'account-setting-card';
        settingCard.innerHTML = `
            <div class="account-setting-name">${account.name}</div>
            <div class="account-setting-actions">
                <button class="btn btn-sm" onclick="editAccount('${account.id}');">编辑</button>
                <button class="btn btn-sm" onclick="deleteAccount('${account.id}');">删除</button>
            </div>
        `;
        gridContainer.appendChild(settingCard);
    });
}

// 渲染账户列表
function renderAccounts() {
    const container = document.getElementById('accountsContainer');
    if (!container) return;
    
    // 渲染账户卡片
    container.innerHTML = '';
    accounts.forEach(account => {
        const accountCard = document.createElement('div');
        accountCard.className = 'account-card';
        accountCard.onclick = () => viewAccountDetails(account);
        
        // 计算账户最新总值
        let latestValue = 0;
        let productCount = 0;
        account.platforms.forEach(platform => {
            platform.products.forEach(product => {
                productCount++;
                if (product.values && product.values.length > 0) {
                    const latestValueEntry = product.values.sort((a, b) => new Date(b.date) - new Date(a.date))[0];
                    latestValue += parseFloat(latestValueEntry.amount) || 0;
                }
            });
        });
        
        accountCard.innerHTML = `
            <div class="account-header">
                <div class="account-name">${account.name}</div>
            </div>
            <div class="account-value">¥${latestValue.toFixed(2)}</div>
            <div class="account-products">${account.platforms.length} 个平台，${productCount} 个产品</div>
        `;
        
        container.appendChild(accountCard);
    });
}

// 查看账户详情
function viewAccountDetails(account) {
    currentAccount = account;
    document.querySelector('.account-management').style.display = 'none';
    
    // 显示平台列表
    const accountDetails = document.getElementById('accountDetails');
    accountDetails.style.display = 'block';
    
    // 更新标题和操作按钮
    accountDetails.innerHTML = `
        <div class="details-header">
            <h3 id="currentAccountName">${account.name}</h3>
            <div style="display: flex; gap: 10px;">
                <button class="btn" id="addPlatformBtn">新增平台</button>
                <button class="btn" id="backToAccountsBtn">返回账户列表</button>
            </div>
        </div>
        <div class="platforms-container" id="platformsContainer">
            <!-- 平台将通过JavaScript动态生成 -->
        </div>
    `;
    
    // 绑定事件处理程序
    document.getElementById('addPlatformBtn').addEventListener('click', addPlatform);
    document.getElementById('backToAccountsBtn').addEventListener('click', backToAccounts);
    
    renderPlatforms();
}

// 返回账户列表
function backToAccounts() {
    currentAccount = null;
    currentPlatform = null;
    document.querySelector('.account-management').style.display = 'block';
    document.getElementById('accountDetails').style.display = 'none';
}

// 渲染平台列表
function renderPlatforms() {
    const container = document.getElementById('platformsContainer');
    if (!container || !currentAccount) return;
    
    container.innerHTML = '';
    container.setAttribute('data-account-id', currentAccount.id);
    
    if (currentAccount.platforms.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666; margin: 20px 0;">暂无平台，请点击"新增平台"按钮添加</p>';
        return;
    }
    
    currentAccount.platforms.forEach((platform, index) => {
        const platformCard = document.createElement('div');
        platformCard.className = 'account-card';
        platformCard.onclick = () => viewPlatformDetails(platform);
        platformCard.draggable = true;
        platformCard.dataset.platformId = platform.id;
        
        // 计算平台最新总值和最后更新日期
        let latestValue = 0;
        let lastUpdateDate = '';
        platform.products.forEach(product => {
            if (product.values && product.values.length > 0) {
                const latestValueEntry = product.values.sort((a, b) => new Date(b.date) - new Date(a.date))[0];
                latestValue += parseFloat(latestValueEntry.amount) || 0;
                // 更新最后更新日期
                if (!lastUpdateDate || new Date(latestValueEntry.date) > new Date(lastUpdateDate)) {
                    lastUpdateDate = latestValueEntry.date;
                }
            }
        });
        
        platformCard.innerHTML = `
            <div class="account-header">
                <span style="font-weight: bold; color: #666;">${index + 1}.</span>
                <div class="account-name">${platform.name}</div>
            </div>
            <div class="account-info">
                <div class="account-value">¥${latestValue.toFixed(2)}</div>
                <div class="account-products">${platform.products.length} 个产品</div>
                <div class="account-last-update">${lastUpdateDate || '暂无更新'}</div>
                <div class="account-actions-card">
                    <button class="btn btn-sm" onclick="editPlatform('${platform.id}'); event.stopPropagation();">编辑</button>
                    <button class="btn btn-sm" onclick="deletePlatform('${platform.id}'); event.stopPropagation();">删除</button>
                </div>
            </div>
        `;
        
        // 绑定拖拽事件
        platformCard.addEventListener('dragstart', handlePlatformDragStart);
        platformCard.addEventListener('dragover', handlePlatformDragOver);
        platformCard.addEventListener('drop', handlePlatformDrop);
        
        container.appendChild(platformCard);
    });
}

// 平台拖拽开始
function handlePlatformDragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.dataset.platformId);
    e.target.style.opacity = '0.5';
}

// 平台拖拽经过
function handlePlatformDragOver(e) {
    e.preventDefault();
    e.target.style.border = '2px dashed #007bff';
}

// 平台拖拽放置
function handlePlatformDrop(e) {
    e.preventDefault();
    e.target.style.border = '';
    
    const draggedPlatformId = e.dataTransfer.getData('text/plain');
    const targetPlatformId = e.target.closest('.account-card').dataset.platformId;
    
    if (draggedPlatformId !== targetPlatformId) {
        const accountId = e.target.closest('.platforms-container').dataset.accountId;
        const account = accounts.find(a => a.id === accountId);
        
        if (account) {
            const draggedIndex = account.platforms.findIndex(p => p.id === draggedPlatformId);
            const targetIndex = account.platforms.findIndex(p => p.id === targetPlatformId);
            
            if (draggedIndex !== -1 && targetIndex !== -1) {
                // 调整顺序
                const [draggedPlatform] = account.platforms.splice(draggedIndex, 1);
                account.platforms.splice(targetIndex, 0, draggedPlatform);
                
                localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
                renderPlatforms();
            }
        }
    }
    
    // 恢复所有元素的不透明度
    document.querySelectorAll('.account-card').forEach(card => {
        card.style.opacity = '';
    });
}

// 查看平台详情
function viewPlatformDetails(platform) {
    currentPlatform = platform;
    
    // 更新标题和操作按钮
    const accountDetails = document.getElementById('accountDetails');
    accountDetails.innerHTML = `
        <div class="details-header">
            <h3>${currentAccount.name} - ${platform.name}</h3>
            <div style="display: flex; gap: 10px;">
                <button class="btn" id="addProductBtn">新增产品</button>
                <button class="btn" id="backToPlatformsBtn">返回平台列表</button>
                <button class="btn" id="manageCategoriesBtn">管理分类</button>
            </div>
        </div>
        <div class="products-container" id="productsContainer">
            <!-- 产品将通过JavaScript动态生成 -->
        </div>
    `;
    
    // 绑定事件处理程序
    document.getElementById('addProductBtn').addEventListener('click', addProduct);
    document.getElementById('backToPlatformsBtn').addEventListener('click', backToPlatforms);
    document.getElementById('manageCategoriesBtn').addEventListener('click', manageCategories);
    
    renderProducts();
}

// 返回平台列表
function backToPlatforms() {
    currentPlatform = null;
    viewAccountDetails(currentAccount);
}

// 渲染产品列表
function renderProducts() {
    const container = document.getElementById('productsContainer');
    if (!container || !currentPlatform) return;
    
    container.innerHTML = '';
    container.setAttribute('data-platform-id', currentPlatform.id);
    
    if (currentPlatform.products.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666; margin: 20px 0;">暂无产品，请点击"新增产品"按钮添加</p>';
        return;
    }
    
    currentPlatform.products.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.draggable = true;
        productCard.dataset.productId = product.id;
        
        // 最新价值
        let latestValue = 0;
        let latestDate = '';
        if (product.values && product.values.length > 0) {
            const latestValueEntry = product.values.sort((a, b) => new Date(b.date) - new Date(a.date))[0];
            latestValue = parseFloat(latestValueEntry.amount) || 0;
            latestDate = latestValueEntry.date;
        }
        
        // 获取分类名称
        const category = productCategories.find(cat => cat.id === product.categoryId);
        const categoryName = category ? category.name : '未分类';
        
        productCard.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px; flex: 1;">
                <span style="font-weight: bold; color: #666;">${index + 1}.</span>
                <div class="product-name" ondblclick="editProductName('${product.id}')" onclick="viewProductHistory('${product.id}')">${product.name} <span style="font-size: 0.8rem; color: #666;">(${categoryName})</span></div>
            </div>
            <div class="product-info">
                <div class="product-value">
                    <div class="latest-amount">¥${latestValue.toFixed(2)}</div>
                    <div class="latest-date">${latestDate || '暂无'}</div>
                </div>
                <div class="product-actions-card">
                    <button class="btn btn-sm" onclick="updateProductData('${product.id}');">更新数据</button>
                    <button class="btn btn-sm" onclick="deleteProduct('${product.id}');">删除</button>
                </div>
            </div>
        `;
        
        // 绑定拖拽事件
        productCard.addEventListener('dragstart', handleProductDragStart);
        productCard.addEventListener('dragover', handleProductDragOver);
        productCard.addEventListener('drop', handleProductDrop);
        
        container.appendChild(productCard);
    });
}

// 产品拖拽开始
function handleProductDragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.dataset.productId);
    e.target.style.opacity = '0.5';
}

// 产品拖拽经过
function handleProductDragOver(e) {
    e.preventDefault();
    e.target.style.border = '2px dashed #007bff';
}

// 产品拖拽放置
function handleProductDrop(e) {
    e.preventDefault();
    e.target.style.border = '';
    
    const draggedProductId = e.dataTransfer.getData('text/plain');
    const targetProductId = e.target.closest('.product-card').dataset.productId;
    
    if (draggedProductId !== targetProductId) {
        if (currentPlatform) {
            const draggedIndex = currentPlatform.products.findIndex(p => p.id === draggedProductId);
            const targetIndex = currentPlatform.products.findIndex(p => p.id === targetProductId);
            
            if (draggedIndex !== -1 && targetIndex !== -1) {
                // 调整顺序
                const [draggedProduct] = currentPlatform.products.splice(draggedIndex, 1);
                currentPlatform.products.splice(targetIndex, 0, draggedProduct);
                
                localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
                renderProducts();
            }
        }
    }
    
    // 恢复所有元素的不透明度
    document.querySelectorAll('.product-card').forEach(card => {
        card.style.opacity = '';
    });
}

// 新增账户
function addAccount() {
    const name = prompt('请输入账户名称:');
    if (name && name.trim()) {
        const newAccount = {
            id: Date.now().toString(),
            name: name.trim(),
            platforms: []
        };
        accounts.push(newAccount);
        localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
        renderAccounts();
        // 更新账户设置网格
        renderAccountSettings();
    }
}

// 编辑账户
function editAccount(accountId) {
    const account = accounts.find(a => a.id === accountId);
    if (account) {
        const newName = prompt('请输入新的账户名称:', account.name);
        if (newName && newName.trim()) {
            account.name = newName.trim();
            localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
            renderAccounts();
            // 更新账户设置网格
            renderAccountSettings();
        }
    }
}

// 删除账户
function deleteAccount(accountId) {
    if (confirm('确定要删除这个账户吗？')) {
        accounts = accounts.filter(a => a.id !== accountId);
        localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
        renderAccounts();
        // 更新账户设置网格
        renderAccountSettings();
    }
}

// 新增产品
function addProduct() {
    if (!currentPlatform) return;
    
    // 创建模态框
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    
    // 生成分类选项
    let categoryOptions = productCategories.map(category => `
        <option value="${category.id}">${category.name}</option>
    `).join('');
    
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>新增产品</h3>
                <span class="close" onclick="this.parentElement.parentElement.parentElement.style.display='none';">&times;</span>
            </div>
            <div class="modal-body">
                <div class="form-group">
                    <label for="productName">产品名称</label>
                    <input type="text" id="productName" placeholder="请输入产品名称">
                </div>
                <div class="form-group">
                    <label for="productCategory">分类</label>
                    <select id="productCategory">
                        ${categoryOptions}
                    </select>
                </div>
                <div class="form-actions">
                    <button class="btn" onclick="this.parentElement.parentElement.parentElement.parentElement.style.display='none';">取消</button>
                    <button class="btn" onclick="saveNewProduct();">保存</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 点击模态框外部关闭
    modal.onclick = function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            setTimeout(() => modal.remove(), 300);
        }
    };
}

// 保存新产品
function saveNewProduct() {
    const name = document.getElementById('productName').value;
    const categoryId = document.getElementById('productCategory').value;
    
    if (name && name.trim() && categoryId) {
        const newProduct = {
            id: Date.now().toString(),
            name: name.trim(),
            categoryId: categoryId,
            values: []
        };
        currentPlatform.products.push(newProduct);
        localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
        renderProducts();
        
        // 关闭模态框
        const modal = document.querySelector('.modal');
        if (modal) {
            modal.style.display = 'none';
            setTimeout(() => modal.remove(), 300);
        }
    }
}

// 管理分类
function manageCategories() {
    // 创建模态框
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    
    // 生成分类列表
    let categoriesHTML = productCategories.map(category => `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid #e9ecef;">
            <span>${category.name}</span>
            <div style="display: flex; gap: 5px;">
                <button class="btn btn-sm" onclick="editCategory('${category.id}');">编辑</button>
                <button class="btn btn-sm" onclick="deleteCategory('${category.id}');">删除</button>
            </div>
        </div>
    `).join('');
    
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>管理分类</h3>
                <span class="close" onclick="this.parentElement.parentElement.parentElement.style.display='none';">&times;</span>
            </div>
            <div class="modal-body">
                <div style="margin-bottom: 20px;">
                    <button class="btn" onclick="addCategory();">新增分类</button>
                </div>
                <div style="max-height: 300px; overflow-y: auto;">
                    ${categoriesHTML}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 点击模态框外部关闭
    modal.onclick = function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            setTimeout(() => modal.remove(), 300);
        }
    };
}

// 新增分类
function addCategory() {
    const name = prompt('请输入分类名称:');
    if (name && name.trim()) {
        const newCategory = {
            id: Date.now().toString(),
            name: name.trim()
        };
        productCategories.push(newCategory);
        localStorage.setItem('assetInventoryCategories', JSON.stringify(productCategories));
        
        // 刷新分类管理模态框
        const modal = document.querySelector('.modal');
        if (modal) {
            modal.style.display = 'none';
            setTimeout(() => {
                modal.remove();
                manageCategories();
            }, 300);
        }
    }
}

// 编辑分类
function editCategory(categoryId) {
    const category = productCategories.find(cat => cat.id === categoryId);
    if (category) {
        const newName = prompt('请输入新的分类名称:', category.name);
        if (newName && newName.trim()) {
            category.name = newName.trim();
            localStorage.setItem('assetInventoryCategories', JSON.stringify(productCategories));
            
            // 刷新分类管理模态框
            const modal = document.querySelector('.modal');
            if (modal) {
                modal.style.display = 'none';
                setTimeout(() => {
                    modal.remove();
                    manageCategories();
                }, 300);
            }
            
            // 刷新产品列表
            if (currentPlatform) {
                renderProducts();
            }
        }
    }
}

// 删除分类
function deleteCategory(categoryId) {
    if (confirm('确定要删除这个分类吗？')) {
        productCategories = productCategories.filter(cat => cat.id !== categoryId);
        localStorage.setItem('assetInventoryCategories', JSON.stringify(productCategories));
        
        // 刷新分类管理模态框
        const modal = document.querySelector('.modal');
        if (modal) {
            modal.style.display = 'none';
            setTimeout(() => {
                modal.remove();
                manageCategories();
            }, 300);
        }
        
        // 刷新产品列表
        if (currentPlatform) {
            renderProducts();
        }
    }
}

// 编辑产品名称（双击）
function editProductName(productId) {
    if (!currentPlatform) return;
    
    const product = currentPlatform.products.find(p => p.id === productId);
    if (product) {
        const newName = prompt('请输入新的产品名称:', product.name);
        if (newName && newName.trim()) {
            product.name = newName.trim();
            localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
            renderProducts();
        }
    }
}

// 查看产品历史数据
function viewProductHistory(productId) {
    if (!currentPlatform) return;
    
    const product = currentPlatform.products.find(p => p.id === productId);
    if (product) {
        let historyHTML = `<h4>${product.name} 的历史数据</h4>`;
        
        if (product.values && product.values.length > 0) {
            historyHTML += `
                <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
                    <tr style="background: #f8f9fa; font-weight: bold;">
                        <th style="padding: 8px; border: 1px solid #e9ecef;">日期</th>
                        <th style="padding: 8px; border: 1px solid #e9ecef;">金额</th>
                        <th style="padding: 8px; border: 1px solid #e9ecef;">操作</th>
                    </tr>
            `;
            
            product.values.sort((a, b) => new Date(b.date) - new Date(a.date)).forEach(value => {
                historyHTML += `
                    <tr>
                        <td style="padding: 8px; border: 1px solid #e9ecef;">${value.date}</td>
                        <td style="padding: 8px; border: 1px solid #e9ecef;">¥${parseFloat(value.amount).toFixed(2)}</td>
                        <td style="padding: 8px; border: 1px solid #e9ecef;">
                            <button class="btn btn-sm" onclick="editValue('${product.id}', '${value.id}');">编辑</button>
                            <button class="btn btn-sm" onclick="deleteValue('${product.id}', '${value.id}');">删除</button>
                        </td>
                    </tr>
                `;
            });
            
            historyHTML += `</table>`;
        } else {
            historyHTML += '<p>暂无历史数据</p>';
        }
        
        // 创建模态框
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'block';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>历史数据</h3>
                    <span class="close" onclick="this.parentElement.parentElement.parentElement.style.display='none';">&times;</span>
                </div>
                <div class="modal-body">
                    ${historyHTML}
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // 点击模态框外部关闭
        modal.onclick = function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
                setTimeout(() => modal.remove(), 300);
            }
        };
    }
}

// 更新产品数据
function updateProductData(productId) {
    if (!currentPlatform) return;
    
    const product = currentPlatform.products.find(p => p.id === productId);
    if (product) {
        // 创建模态框
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'block';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>更新 ${product.name} 的数据</h3>
                    <span class="close" onclick="this.parentElement.parentElement.parentElement.style.display='none';">&times;</span>
                </div>
                <div class="modal-body">
                    <div class="form-group">
                        <label for="updateDate">日期</label>
                        <input type="date" id="updateDate" value="${new Date().toISOString().split('T')[0]}">
                    </div>
                    <div class="form-group">
                        <label for="updateAmount">金额</label>
                        <input type="number" id="updateAmount" step="0.01" min="0" placeholder="请输入金额">
                    </div>
                    <div class="form-actions">
                        <button class="btn" onclick="this.parentElement.parentElement.parentElement.parentElement.style.display='none';">取消</button>
                        <button class="btn" onclick="saveProductData('${product.id}');">保存</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // 点击模态框外部关闭
        modal.onclick = function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
                setTimeout(() => modal.remove(), 300);
            }
        };
    }
}

// 保存产品数据
function saveProductData(productId) {
    if (!currentPlatform) return;
    
    const date = document.getElementById('updateDate').value;
    const amount = document.getElementById('updateAmount').value;
    
    if (date && amount && !isNaN(parseFloat(amount))) {
        const product = currentPlatform.products.find(p => p.id === productId);
        if (product) {
            const newValue = {
                id: Date.now().toString(),
                date: date,
                amount: parseFloat(amount).toFixed(2)
            };
            product.values.push(newValue);
            localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
            renderProducts();
            
            // 关闭模态框
            const modal = document.querySelector('.modal');
            if (modal) {
                modal.style.display = 'none';
                setTimeout(() => modal.remove(), 300);
            }
        }
    }
}

// 删除产品
function deleteProduct(productId) {
    if (!currentPlatform) return;
    
    if (confirm('确定要删除这个产品吗？')) {
        currentPlatform.products = currentPlatform.products.filter(p => p.id !== productId);
        localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
        renderProducts();
    }
}

// 编辑价值时点
function editValue(productId, valueId) {
    if (!currentPlatform) return;
    
    const product = currentPlatform.products.find(p => p.id === productId);
    if (product) {
        const value = product.values.find(v => v.id === valueId);
        if (value) {
            const newDate = prompt('请输入日期 (YYYY-MM-DD):', value.date);
            const newAmount = prompt('请输入金额:', value.amount);
            
            if (newDate && newAmount && !isNaN(parseFloat(newAmount))) {
                value.date = newDate;
                value.amount = parseFloat(newAmount).toFixed(2);
                localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
                renderProducts();
            }
        }
    }
}

// 删除价值时点
function deleteValue(productId, valueId) {
    if (!currentPlatform) return;
    
    const product = currentPlatform.products.find(p => p.id === productId);
    if (product) {
        if (confirm('确定要删除这个价值时点吗？')) {
            product.values = product.values.filter(v => v.id !== valueId);
            localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
            renderProducts();
        }
    }
}

// 新增平台
function addPlatform() {
    if (!currentAccount) return;
    
    const name = prompt('请输入平台名称:');
    if (name && name.trim()) {
        const newPlatform = {
            id: Date.now().toString(),
            name: name.trim(),
            products: []
        };
        currentAccount.platforms.push(newPlatform);
        localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
        renderPlatforms();
    }
}

// 编辑平台
function editPlatform(platformId) {
    if (!currentAccount) return;
    
    const platform = currentAccount.platforms.find(p => p.id === platformId);
    if (platform) {
        const newName = prompt('请输入新的平台名称:', platform.name);
        if (newName && newName.trim()) {
            platform.name = newName.trim();
            localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
            renderPlatforms();
        }
    }
}

// 删除平台
function deletePlatform(platformId) {
    if (!currentAccount) return;
    
    if (confirm('确定要删除这个平台吗？删除后平台下的所有产品也会被删除。')) {
        currentAccount.platforms = currentAccount.platforms.filter(p => p.id !== platformId);
        localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
        renderPlatforms();
    }
}

// 导出账户
function exportAccounts() {
    const data = accounts.map(account => {
        let productCount = 0;
        account.platforms.forEach(platform => {
            productCount += platform.products.length;
        });
        return {
            账户名称: account.name,
            平台数量: account.platforms.length,
            产品数量: productCount
        };
    });
    
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '资产账户');
    XLSX.writeFile(wb, '资产账户列表.xlsx');
}

// 导入账户
function importAccounts() {
    document.getElementById('accountFile').click();
}

// 下载账户模板
function downloadAccountTemplate() {
    const templateData = [
        { 账户名称: '金融资产' },
        { 账户名称: '负债' },
        { 账户名称: '固定资产' },
        { 账户名称: '应收款' }
    ];
    
    const ws = XLSX.utils.json_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '资产账户模板');
    XLSX.writeFile(wb, '资产账户导入模板.xlsx');
}

// 导出产品
function exportProducts() {
    if (!currentAccount) return;
    
    const data = currentAccount.products.map(product => {
        return {
            产品名称: product.name,
            价值时点数量: product.values.length
        };
    });
    
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '产品');
    XLSX.writeFile(wb, `${currentAccount.name}_产品.xlsx`);
}

// 导入产品
function importProducts() {
    document.getElementById('productFile').click();
}

// 下载产品模板
function downloadProductTemplate() {
    const templateData = [
        { 产品名称: '示例产品1' },
        { 产品名称: '示例产品2' }
    ];
    
    const ws = XLSX.utils.json_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '产品模板');
    XLSX.writeFile(wb, '产品导入模板.xlsx');
}

// 处理账户文件导入
document.getElementById('accountFile')?.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        
        // 处理导入的数据
        jsonData.forEach(item => {
            if (item['账户名称']) {
                const existingAccount = accounts.find(a => a.name === item['账户名称']);
                if (!existingAccount) {
                    accounts.push({
                        id: Date.now().toString(),
                        name: item['账户名称'],
                        platforms: []
                    });
                }
            }
        });
        
        localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
        renderAccounts();
        alert('账户导入成功！');
    };
    reader.readAsArrayBuffer(file);
});

// 处理产品文件导入
document.getElementById('productFile')?.addEventListener('change', function(e) {
    if (!currentPlatform) return;
    
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        
        // 处理导入的数据
        jsonData.forEach(item => {
            if (item['产品名称']) {
                const existingProduct = currentPlatform.products.find(p => p.name === item['产品名称']);
                if (!existingProduct) {
                    // 默认使用第一个分类
                    const defaultCategoryId = productCategories.length > 0 ? productCategories[0].id : null;
                    currentPlatform.products.push({
                        id: Date.now().toString(),
                        name: item['产品名称'],
                        categoryId: defaultCategoryId,
                        values: []
                    });
                }
            }
        });
        
        localStorage.setItem('assetInventoryAccounts', JSON.stringify(accounts));
        renderProducts();
        alert('产品导入成功！');
    };
    reader.readAsArrayBuffer(file);
});

// 初始化资产盘点页面
function initAssetInventoryPage() {
    // 确保DOM元素已加载
    setTimeout(function() {
        initAssetInventory();
    }, 100);
}

// 页面加载完成后初始化
window.addEventListener('load', function() {
    // 初始化资产盘点页面
    if (window.location.hash === '#asset-inventory' || document.getElementById('asset-inventory-page')) {
        initAssetInventoryPage();
    }
    
    // 监听导航变化
    window.addEventListener('hashchange', function() {
        if (window.location.hash === '#asset-inventory') {
            initAssetInventoryPage();
        }
    });
    
    // 监听导航链接点击
    document.querySelectorAll('.nav-link[href="#asset-inventory"]').forEach(function(link) {
        link.addEventListener('click', function() {
            setTimeout(function() {
                initAssetInventoryPage();
            }, 100);
        });
    });
});

// 初始化页面
init();