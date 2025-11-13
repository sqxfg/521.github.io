<template>
    <div class="contentBox" v-loading="loading">
        <el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="68px" >
            <el-form-item prop="source">
                <el-select placeholder="请选择来源标签" v-model="queryParams.source">
                    <el-option v-for="(item,index) in sourceList" :key="index" :label="item.dictLabel" :value="item.dictValue" />
                </el-select>
            </el-form-item>
            <el-form-item prop="time">
				<el-date-picker v-model="queryParams.time" placeholder="请选择干预时间" type="date" format="YYYY/MM/DD" value-format="YYYY-MM-DD" align="right">
				</el-date-picker>
			</el-form-item>
            <el-form-item>
                <el-button type="primary" icon="Search" @click="search">搜索</el-button>
                <el-button icon="refresh" @click="reset">重置</el-button>
            </el-form-item>
		</el-form>
        <div class="btnPosition">
            <el-button type="primary" v-if="dataList2.length > 0" @click="crisisClick">危机干预</el-button>
        </div>
        <div v-if="dataList1.length != 0 || dataList2.length != 0" class="formBox1" style="position: relative;">
            <div v-if="dataList2.length != 0">
                <div class="topLine">
                    <div class="quan1">
                        <div class="dian1"></div>
                    </div>
                </div>
            </div>
            <div v-if="dataList2.length > 0" style="position: relative;">   
                <div  v-for="(item,index) in showTopList" :key="index"  >
                    <div class="typeBox" ref="typeBox">
                        <div class="typeTimeBox">
                            <span>{{item.createTime}}</span>
                        </div>
                        <!-- 出库 -->
                        <div class="type1" ref="type1" v-if="item.addType == 1">
                            <div class="quan" >
                                <div class="dian"></div>
                            </div>
                            <div class="nameBox">{{ item.nickName }}（{{item.createBy}}）</div>
                            <div class="contentPadd">出库备注：{{ item.remark ? item.remark : '--' }}</div>
                            <div class="contentPadd">出库状态：{{item.reviewStatus == 3 ? '出库预审中' : item.reviewStatus == 4 ? '出库预审拒绝':''}}</div>
                            <div class="contentPadd" v-if="item.reviewStatus == 4 && item.status == 0">驳回原因：{{item.outboundExamineReason}}</div>
                            <div class="typeBtn11">
                                <el-button key="primary" type="primary" v-if="item.addType == 3 && !isMoreThanTwoDays(item)" link @click="editClick(item)">编辑信息</el-button>
                                <el-button key="primary" type="primary" 
                                v-if="(item.source == 0 || item.source == 1 || item.source == 4 ||item.source == 8) && item.privacyStatus == 1" 
                                @click="publiceClick(item.privacyStatus,item)" link >{{item.privacyStatus == 0 ? '设为隐私' : '设为公开'}}</el-button>
                                <el-button key="primary" type="primary" v-if="item.source != 5 && item.source != 6 && item.source != '8' && item.source != '9'" @click="goDetail(item)" link >查看详情</el-button>
                                <el-button key="primary" type="primary" link @click="lookReport(item,orgindex)" 
                                v-if="(item.source == 5 || item.source == 6) && 
                                item.orgTaskTesterInfoVo.orgTaskReportList.length>0">查看报告</el-button>
                            </div>
                        </div>
                        <!-- 危机干预 -->
                        <div class="type1" ref="type1" v-if="item.addType == 3">
                            <div class="quan" >
                                <div class="dian"></div>
                            </div>
                            <div class="nameBox">{{item.nickName}}（{{item.createBy}}）</div>
                            <div class="type1-1">
                                <div class="contentPadd">干预方式：{{ item.type == ''? '--':item.type == '0'? '团体干预': '个体干预'}}</div>
                                <div class="contentPadd">干预人：{{ item.nickName }}</div>
                                <div class="contentPadd">状态：
                                    {{ item.status == 0 ? '正常' : item.status == 1 ? '关注' : item.status == 2 ? '风险' : item.status == 3 ? '高危' : '管控'}}
                                </div>
                                <div class="contentPadd">干预日期：{{ item.createTime }}</div>
                                <div class="contentPadd" v-if="item.reviewStatus == 4 && item.status == 0">驳回原因：{{item.outboundExamineReason}}</div>
                                <div class="contentPadd" v-if="item.attachment">附件：
                                        <el-button
                                        size="small"
                                        type="primary"
                                        v-for="(Item, index) of item.attachmentName.split(',')"
                                        :key="index"
                                        link
                                        @click="downLoadRecord(item, index)"
                                        >{{ Item }}</el-button>
                                </div>
                                <div class="contentPadd" v-if="item.privacyStatus != 0">隐私状态：{{ item.privacyStatus == 0 ? '公开' : '隐私' }}</div>
                                <div class="contentPadd">
                                    危机事件经过：{{ item.crisisProcess ? item.crisisProcess :'--'}}
                                </div>
                                <div class="contentPadd">
                                    危机干预过程：{{ item.interventionProcess ? item.interventionProcess : '--' }}
                                </div>
                                <div class="contentPadd">
                                    后续处理方案：{{ item.subsequentProcess ? item.subsequentProcess : '--' }}
                                </div>
                            </div>
                            <div class="typeBtn11">
                                <el-button key="primary" type="primary" v-if="item.addType == 3 && !isMoreThanTwoDays(item) " link @click="editClick(item)">编辑信息</el-button>
                                <el-button key="primary" type="primary" 
                                v-if="(item.source == 0 || item.source == 1 || item.source == 4 || item.source == 9) 
                                && item.privacyStatus == 1 && isSelf(item)" 
                                @click="publiceClick(item.privacyStatus,item)" link >{{item.privacyStatus == 0 ? '设为隐私' : '设为公开'}}</el-button>
                                <el-button key="primary" type="primary" v-if="item.source != 5 && item.source != 6 && item.source != '8'" @click="goDetail(item)" link >查看详情</el-button>
                                <el-button key="primary" type="primary" link @click="lookReport(item,orgindex)" 
                                v-if="(item.source == 5 || item.source == 6) && 
                                item.orgTaskTesterInfoVo.orgTaskReportList.length>0">查看报告</el-button>
                            </div>
                        </div>
                        <!-- 入库 -->
                        <div class="type1" ref="type1" v-if="item.addType == 0 && item.source != 7">
                            <div class="quan" >
                                <div class="dian"></div>
                            </div>
                            <div class="nameBox">{{ item.nickName }}（{{item.createBy}}）</div>
                            <div class="contentPadd">通过
                                {{item.sourceName}}
                                添加了记录数据；标记危机等级为【
                                {{item.status == 0 ? '正常' : item.status == 1 ? '关注' :item.status == 2 ? '风险' : item.status == 3 ? '高危' : '管控'}}
                                】</div>
                            <div class="contentPadd" v-if="item.privacyStatus != 0 && (item.source == 0 || item.source == 1 || item.source == 4 || item.source == 9)">隐私状态：{{ item.privacyStatus == 0 ? '公开' : '隐私' }}</div>
                            <div class="contentPadd" v-if="item.attachment">附件：
                                    <el-button
                                        size="small"
                                        type="primary"
                                        v-for="(Item, index) of item.attachmentName.split(',')"
                                        :key="index"
                                        link
                                        @click="downLoadRecord(item, index)"
                                        >{{ Item }}</el-button>
                            </div>
                            <div class="contentPadd">
                                入库备注：{{ item.remark ? item.remark : '--'}}
                            </div>
                            <div class="typeBtn11">
                                <el-button key="primary" type="primary" v-if="item.addType == 3 && !isMoreThanTwoDays(item)" link @click="editClick(item)">编辑信息</el-button>
                                <el-button key="primary" type="primary" 
                                v-if="(item.source == 0 || item.source == 1 || item.source == 4 ||item.source == 8) && item.privacyStatus == 1" 
                                @click="publiceClick(item.privacyStatus,item)" link >{{item.privacyStatus == 0 ? '设为隐私' : '设为公开'}}</el-button>
                                <el-button key="primary" type="primary" v-if="item.source != 5 && item.source != 6 && item.source != '8' && item.source != '9'" @click="goDetail(item)" link >查看详情</el-button>
                                <el-button key="primary" type="primary" link @click="lookReport(item,orgindex)" 
                                v-if="(item.source == 5 || item.source == 6) && 
                                item.orgTaskTesterInfoVo.orgTaskReportList.length>0">查看报告</el-button>
                            </div>
                        </div>
                        <!-- 危机事件 -->
                        <div class="type1" v-if="item.addType == 0 && item.source == 7">
                            <div class="quan" >
                                <div class="dian"></div>
                            </div>
                            <div class="nameBox">{{ item.nickName }}（{{item.createBy}}）</div>
                            <div class="contentPadd">通过
                                {{item.sourceName}}
                                添加了记录数据；标记危机等级为【
                                {{item.status == 0 ? '正常' : item.status == 1 ? '关注' :item.status == 2 ? '风险' : item.status == 3 ? '高危' : '管控'}}
                                】</div>
                            <div class="contentPadd" v-if="item.attachment">附件：
                                <el-button
                                    size="small"
                                    type="primary"
                                    v-for="(Item, index) of item.attachmentName.split(',')"
                                    :key="index"
                                    link
                                    @click="downLoadRecord(item, index)"
                                    >{{ Item }}</el-button>
                            </div>
                            <div class="contentPadd">
                                事件概述：{{ item.remark ? item.remark : '--' }}
                            </div>
                            <!-- <div class="contentPadd">
                                处理方案：{{ item.programme ? item.programme : '--' }}
                            </div>
                            <div class="contentPadd">
                                处理结果：{{ item.result ?item.result : "--" }}
                            </div> -->
                            <div class="typeBtn11">
                                <el-button key="primary" type="primary" v-if="item.addType == 3 && !isMoreThanTwoDays(item)" link @click="editClick(item)">编辑信息</el-button>
                                <el-button key="primary" type="primary" 
                                v-if="(item.source == 0 || item.source == 1 || item.source == 4 ||item.source == 8) && item.privacyStatus == 1" 
                                @click="publiceClick(item.privacyStatus,item)" link >{{item.privacyStatus == 0 ? '设为隐私' : '设为公开'}}</el-button>
                                <el-button key="primary" type="primary" v-if="item.source != 5 && item.source != 6 && item.source != '8' && item.source != '9'" @click="goDetail(item)" link >查看详情</el-button>
                                <el-button key="primary" type="primary" link @click="lookReport(item,orgindex)" 
                                v-if="(item.source == 5 || item.source == 6) && 
                                item.orgTaskTesterInfoVo.orgTaskReportList.length>0">查看报告</el-button>
                            </div>
                        </div>
                        <!-- 添加危机人 -->
                        <div class="type1" ref="type1" v-if="item.addType == 2">
                            <div class="quan" >
                                <div class="dian"></div>
                            </div>
                            <div class="nameBox">{{ item.nickName }}（{{item.createBy}}）</div>
                            <div class="contentPadd">通过
                                {{item.sourceName}}添加了记录数据；标记危机等级为【
                                {{item.status == 0 ? '正常' : item.status == 1 ? '关注' :item.status == 2 ? '风险' : item.status == 3 ? '高危' : '管控'}}
                                】</div>
                            <div class="contentPadd" v-if="item.attachment">附件：
                                 <el-button
                                        size="small"
                                        type="primary"
                                        v-for="(Item, index) of item.attachmentName.split(',')"
                                        :key="index"
                                        link
                                        @click="downLoadRecord(item, index)"
                                        >{{ Item }}</el-button>
                            </div>
                            <div class="contentPadd">
                                危机经过：{{ item.crisisProcess ? item.crisisProcess : '--' }}
                            </div>
                            <div class="contentPadd">
                                初步处理及后续计划：{{ item.subsequentProcess ? item.subsequentProcess : '--'}}
                            </div>
                            <div class="typeBtn11">
                                <el-button key="primary" type="primary" v-if="item.addType == 3 && !isMoreThanTwoDays(item)" link @click="editClick(item)">编辑信息</el-button>
                                <el-button key="primary" type="primary" 
                                v-if="(item.source == 0 || item.source == 1 || item.source == 4 ||item.source == 8) && item.privacyStatus == 1" 
                                @click="publiceClick(item.privacyStatus,item)" link >{{item.privacyStatus == 0 ? '设为隐私' : '设为公开'}}</el-button>
                                <el-button key="primary" type="primary" v-if="item.source != 5 && item.source != 6 && item.source != 8 && item.source != 9" @click="goDetail(item)" link >查看详情</el-button>
                                <el-button key="primary" type="primary" link @click="lookReport(item,orgindex)" 
                                v-if="(item.source == 5 || item.source == 6) && 
                                item.orgTaskTesterInfoVo.orgTaskReportList.length>0">查看报告</el-button>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="iconBox" v-if="!showAll && dataList2.length > 2" @click="expand"><el-icon><ArrowDown /></el-icon></div>
                <div class="iconBox1" v-if="showAll && dataList2.length > 2" @click="expand"><el-icon><ArrowUp /></el-icon></div>
            </div>
           <div v-if="dataList1.length > 0">
                <div  v-for="(item1,index1) in dataList1" :key="index1">
                    <div class="bottomMargin" v-if="item1.length > 0">
                        <div class="bottomBox">
                            <div class="bottomBoxItem">{{item1[item1.length - 1].createTime}}至{{ item1[0].createTime }}</div>
                            <div class="bottomBoxItem">解除人：{{ item1[0].nickName }}</div>
                            <div class="bottomBoxItem">标签：{{ item1[0].sourceName }}</div>
                            <div class="linkIconBox" style="">
                                <img src="@/assets/icons/Vector.png" width="19" height="20" alt="">
                                <span style="padding-left: 10px;">已解除</span>
                            </div>
                            <div class="iconBoxBottom" v-if="indexList.indexOf(index1) == -1" @click="expandBottomAdd(index1)">
                                <el-icon color="#3794FE"><ArrowDown /></el-icon>
                            </div>
                            <div class="iconBoxBottom1" v-else  @click="expandBottomRemove(index1)">
                                <el-icon color="#3794FE"><ArrowUp /></el-icon>
                            </div>
                        </div>
                        <div v-if="indexList.indexOf(index1) != -1" style="padding: 0 10px;padding-bottom: 25px;">
                            <div v-for="(item,index) in item1" :key="index">
                                <div class="typeBox" ref="typeBox2">
                                    <div class="typeTimeBox">
                                        <span>{{ item.createTime }}</span>
                                    </div>
                                    <!-- 出库 -->
                                    <div class="type2" v-if="item.addType == 1">
                                        <div class="quan" >
                                            <div class="dian"></div>
                                        </div>
                                        <div class="nameBox">{{ item.nickName }}（{{item.createBy}}）</div>
                                        <div class="contentPadd">出库备注：{{ item.remark ? item.remark : '--' }}</div>
                                        <div class="contentPadd">出库状态：{{item.reviewStatus == 3 ? '出库预审中' : item.reviewStatus == 4 ? '出库预审拒绝':''}}</div>
                                        <div class="contentPadd" v-if="item.reviewStatus == 4">驳回原因：{{item.outboundExamineReason}}</div>
                                        <div class="typeBtn11">
                                            <el-button key="primary" type="primary" v-if="item.source != 5 && item.source != 6 && item.source != '8' && item.source != '9'" @click="goDetail(item)" link >查看详情</el-button>
                                            <el-button key="primary" type="primary" link @click="lookReport(item,orgindex)" 
                                            v-if="(item.source == 5 || item.source == 6) && 
                                            item.orgTaskTesterInfoVo.orgTaskReportList.length>0">查看报告</el-button>
                                        </div>
                                    </div>
                                    <!-- 危机干预 -->
                                    <div class="type2" v-if="item.addType == 3">
                                        <div class="quan" >
                                            <div class="dian"></div>
                                        </div>
                                        <div class="nameBox">{{item.nickName}}（{{item.createBy}}）</div>
                                        <div class="type1-1">
                                            <div class="contentPadd">干预方式：{{ item.type == ''? '--':item.type == '0'? '团体干预': '个体干预'}}</div>
                                            <div class="contentPadd">干预人：{{ item.nickName }}</div>
                                            <div class="contentPadd">状态：
                                                {{ item.status == 0 ? '正常' : item.status == 1 ? '关注' : item.status == 2 ? '风险' : item.status == 3 ? '高危' : '管控'}}
                                            </div>
                                            <div class="contentPadd">干预日期：{{ item.createTime }}</div>
                                            <div class="contentPadd" v-if="item.attachment">附件：
                                                <el-button
                                                size="small"
                                                type="primary"
                                                v-for="(Item, index) of item.attachmentName.split(',')"
                                                :key="index"
                                                link
                                                @click="downLoadRecord(item, index)"
                                                >{{ Item }}</el-button>
                                            </div>
                                            <div class="contentPadd" v-if="item.privacyStatus != 0">隐私状态：{{ item.privacyStatus == 0 ? '公开' : '隐私' }}</div>
                                            <div class="contentPadd">
                                                危机事件经过：{{ item.crisisProcess ? item.crisisProcess : '--' }}
                                            </div>
                                            <div class="contentPadd">
                                                危机干预过程：{{ item.interventionProcess ? item.interventionProcess : '--' }}
                                            </div>
                                            <div class="contentPadd">
                                                后续处理方案：{{ item.subsequentProcess ? item.subsequentProcess  : '--'}}
                                            </div>
                                        </div>
                                        <div class="typeBtn11">
                                            <el-button key="primary" type="primary" v-if="item.source != 5 && item.source != 6 && item.source != '8'" @click="goDetail(item)" link >查看详情</el-button>
                                            <el-button key="primary" type="primary" link @click="lookReport(item,orgindex)" 
                                            v-if="(item.source == 5 || item.source == 6) && 
                                            item.orgTaskTesterInfoVo.orgTaskReportList.length>0">查看报告</el-button>
                                        </div>
                                    </div>
                                    <!-- 入库 -->
                                    <div class="type2" v-if="item.addType == 0 && item.source != 7">
                                        <div class="quan" >
                                            <div class="dian"></div>
                                        </div>
                                        <div class="nameBox">{{item.nickName}}（{{item.createBy}}）</div>
                                        <div class="contentPadd">通过
                                            {{item.sourceName}}
                                            添加了记录数据；标记危机等级为【
                                            {{item.status == 0 ? '正常' : item.status == 1 ? '关注' :item.status == 2 ? '风险' : item.status == 3 ? '高危' : '管控'}}
                                            】</div>
                                        <div class="contentPadd" v-if="item.attachment">附件：
                                            <el-button
                                            size="small"
                                            type="primary"
                                            v-for="(Item, index) of item.attachmentName.split(',')"
                                            :key="index"
                                            link
                                            @click="downLoadRecord(item, index)"
                                            >{{ Item }}</el-button>
                                        </div>
                                        <div class="contentPadd">
                                            入库备注：{{ item.remark ? item.remark : '--' }}
                                        </div>
                                        <div class="typeBtn11">
                                            <el-button key="primary" type="primary" v-if="item.source != 5 && item.source != 6 && item.source != '8' && item.source != '9'" @click="goDetail(item)" link >查看详情</el-button>
                                            <el-button key="primary" type="primary" link @click="lookReport(item,orgindex)" 
                                            v-if="(item.source == 5 || item.source == 6) && 
                                            item.orgTaskTesterInfoVo.orgTaskReportList.length>0">查看报告</el-button>
                                        </div>
                                    </div>
                                    <!-- 危机事件 -->
                                    <div class="type2" v-if="item.addType == 0 && item.source == 7">
                                        <div class="quan" >
                                            <div class="dian"></div>
                                        </div>
                                        <div class="nameBox">{{ item.nickName }}（{{item.createBy}}）</div>
                                        <div class="contentPadd">通过
                                            {{item.sourceName}}
                                            添加了记录数据；标记危机等级为【
                                            {{item.status == 0 ? '正常' : item.status == 1 ? '关注' :item.status == 2 ? '风险' : item.status == 3 ? '高危' : '管控'}}
                                            】</div>
                                        <div class="contentPadd" v-if="item.attachment">
                                            <el-button
                                            size="small"
                                            type="primary"
                                            v-for="(Item, index) of item.attachmentName.split(',')"
                                            :key="index"
                                            link
                                            @click="downLoadRecord(item, index)"
                                            >{{ Item }}</el-button>
                                        </div>
                                        <div class="contentPadd">
                                            事件概述：{{ item.remark ? item.remark : '--' }}
                                        </div>
                                        <!-- <div class="contentPadd">
                                            处理方案：{{ item.programme ? item.programme : '--' }}
                                        </div>
                                        <div class="contentPadd">
                                            处理结果：{{ item.result ?item.result : "--" }}
                                        </div> -->
                                        <div class="typeBtn11">
                                            <el-button key="primary" type="primary" v-if="item.source != 5 && item.source != 6 && item.source != '8' && item.source != '9'" @click="goDetail(item)" link >查看详情</el-button>
                                            <el-button key="primary" type="primary" link @click="lookReport(item,orgindex)" 
                                            v-if="(item.source == 5 || item.source == 6) && 
                                            item.orgTaskTesterInfoVo.orgTaskReportList.length>0">查看报告</el-button>
                                        </div>
                                    </div>
                                    <!-- 添加危机人 -->
                                    <div class="type2" v-if="item.addType == 2">
                                        <div class="quan" >
                                            <div class="dian"></div>
                                        </div>
                                        <div class="nameBox">{{ item.nickName }}（{{item.createBy}}）</div>
                                        <div class="contentPadd">通过
                                            {{item.sourceName}}添加了记录数据；标记危机等级为【
                                            {{item.status == 0 ? '正常' : item.status == 1 ? '关注' :item.status == 2 ? '风险' : item.status == 3 ? '高危' : '管控'}}
                                            】</div>
                                        <div class="contentPadd" v-if="item.attachment">
                                            <el-button
                                            size="small"
                                            type="primary"
                                            v-for="(Item, index) of item.attachmentName.split(',')"
                                            :key="index"
                                            link
                                            @click="downLoadRecord(item, index)"
                                            >{{ Item }}</el-button>
                                        </div>
                                        <div class="contentPadd">
                                            危机经过：{{ item.crisisProcess ? item.crisisProcess : '--' }}
                                        </div>
                                        <div class="contentPadd">
                                            初步处理及后续计划：{{ item.subsequentProcess ? item.subsequentProcess : '--'}}
                                        </div>
                                        <div class="typeBtn11">
                                            <el-button key="primary" type="primary" v-if="item.source != 5 && item.source != 6 && item.source != '8' && item.source != '9'" @click="goDetail(item)" link >查看详情</el-button>
                                            <el-button key="primary" type="primary" link @click="lookReport(item,orgindex)" 
                                            v-if="(item.source == 5 || item.source == 6) && 
                                            item.orgTaskTesterInfoVo.orgTaskReportList.length>0">查看报告</el-button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
           </div>
        </div>
         <div v-else class="formBox1">
            <div class="noData">
                暂无干预记录
            </div>
        </div>
        <el-dialog v-model="dialogVisible" title="选择报告" width="500" :before-close="handleClose" align-center>
            <el-radio-group v-model="radioValue" @change="radioChange">
                <div style="display: flex;flex-direction: column;padding-left: 30px;">
                    <div v-for="(item,index) in reportData.orgTaskReportList" :key="index">
                        <el-radio :value="item.scaleId" :label="item.scaleName">{{ item.scaleName }}</el-radio>
                    </div>
                </div>
            </el-radio-group>
            <template #footer>
                <div class="dialog-footer">
                    <el-button @click="cancelReport">取消</el-button>
                    <el-button type="primary" @click="confirmReport">
                        确认
                    </el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>
<!-- 0:入库；1:出库；2:危机库添加；3:危机干预 -->
<script>
import {getDEtailPro,getyyDetail,editRecordDetail,getselectOrgTaskTesterById} from '@/api/crisis'
import {setStorage,getStorage} from '@/utils/auth'
import {getDicts} from '@/api/system/dict/data'
export default {
    data(){
        return{
           queryParams:{
            taskStatus:'',
            time:''
           },
           tableCheckedVal:[] ,
           dataList1:[],
           dataList2:[],
           loading:false,
           showAll:false,
           showAllBottom:false,
           showTopList:[],
           indexList:[],
           sourceList:[],
           dialogVisible:false,
           reportData:[],
           radioValue:'',
           SelectScaleName:''
        }
    },
    updated(){
        let domObj1 = this.$refs.typeBox
        let domObj2 = this.$refs.typeBox2
        if(domObj1){
            domObj1.forEach((item,index) => {
                item.children[item.children.length - 1].style.borderLeftWidth = '1px'
                item.children[item.children.length - 1].style.borderLeftColor = '#409EFF'
                item.children[item.children.length - 1].style.borderLeftStyle = 'solid'
            })
            domObj1[domObj1.length - 1].children[domObj1[domObj1.length - 1].children.length - 1].style.border = 'none'
        }
        if(domObj2 && domObj2.length > 0){
            domObj2[domObj2.length - 1].children[domObj2[domObj2.length - 1].children.length - 1].style.border = 'none'
        }
    },
    methods:{
        radioChange(e){
            this.SelectScaleName = e
        },
        cancelReport(){
            this.dialogVisible = false
            this.reportData = []
            this.radioValue = 0
        },
        confirmReport(){
            if(this.SelectScaleName == ''){
                return this.$message.error('请选择要查看的报告')
            }
            let SelObj = ''
            this.reportData.orgTaskReportList.forEach(item => {
                if(item.scaleName == this.SelectScaleName){
                    SelObj = item
                }
            })
            this.dialogVisible = false
            let scaleId = SelObj.scaleId
			this.$router.push({
				path: "/testTask/individualReport",
				query: {
					taskId: this.reportData.taskId,
					visitorId: this.reportData.visId,
					scaleId: scaleId,
					templateId: this.reportData.templateId,
				},
			});
        },
        handleClose(){
            this.dialogVisible = false
            this.reportData = []
            this.radioValue = ''
            this.SelectScaleName = ''
        },
        isSelf(item){
            return getStorage('userName') == item.createBy
        },
        getSourceList(){
            getDicts('crisis_source').then(res => {
                this.sourceList = res.data
            })
		},
         //（0：心理记录，1：谈心谈话，2：心理周报，3：心理月报，4：心理预约，5：个体测评，6：团体测评，7：危机事件，8 ：危机库添加，9:干预记录）
        isCreatedBy(obj){
            let userType = getStorage('userType')
            if(userType == '00' || userType == null){
                return true
            }  
            let userName = getStorage('userName')
            if(obj.source == 0 || obj.source == 1 || obj.source == 4 || obj.source == 9){
                let isCrea = obj.createBy == userName 
                if(isCrea){
                    return true
                }else {
                    return obj.privacyStatus == 0
                }
            } else {
                return true
            }
        },
        downEnclosure(url){
            window.location.href=url
        },
        crisisClick(){
            this.$router.push({
				path:'addIntervention',
				query:{
					handleType:'noBatch'
				}
			})
        },
        isMoreThanTwoDays(item) {
            let userName = getStorage('userName')
            let userType = getStorage('userType')   
            if(item.userName == userName || userType == '00'){
                const now = new Date();
                const date = new Date(item.createTime);
                const timeDiff = now.getTime() - date.getTime();
                const daysDiff = timeDiff / (1000 * 60 * 60 * 24);
                return daysDiff > 2;
            } else {
                return true
            }
        },
        editClick(item){
            setStorage('interVenData',JSON.stringify(item))
            this.$router.push({
                path:'/intervene/addIntervention',
                query:{
                    handleType:'noBatch',
                    isEdit:true
                }
            })
        },
        lookReport(row,index) {
            this.reportData = row.orgTaskTesterInfoVo
            this.dialogVisible = true
			// if (getStorage('reportsLimitation') == '0') {
			// 	this.$router.push({
			// 		path: "individualReport",
			// 		query: {
			// 			taskId: row.taskId,
			// 			visitorId: row.orgTaskTester[0].visId,
			// 			templateId: row.templateId,
			// 		},
			// 	});
			// } else if (getStorage('reportsLimitation') == '1') {
			// 	let url = row.reportUrl
			// 	if (url) {
			// 		window.open(`https://view.officeapps.live.com/op/view.aspx?src=${url}`)
			// 	} else {
			// 		this.$message({
			// 			message: "报告为次日生成，暂时无法查看",
			// 			type: "warning",
			// 		});
			// 	}
			// }
		},
        goDetail(item){
            //（0：心理记录，1：谈心谈话，2：心理周报，3：心理月报，4：心理预约，5：个体测评，6：团体测评，7：危机事件，8 ：危机库添加，9:干预记录）
            if(item.source == '1'){
                this.$router.push({
                    path:'/testTask/PsychologicalWork/crisisTalkDetail',
                    query:{
                        id:item.sourceId
                    }
                })
            } else if(item.source == '2'){
                this.$router.push({
					path: "/testTask/PsychologicalWork/crisisWeekMonthDetail",
					query:{
						id:item.sourceId,
						isWeek:"1"
					}
				});
            } else if(item.source == '3'){
                this.$router.push({
                    path:'/testTask/PsychologicalWork/crisisWeekMonthDetail',
                    query:{
						id:item.sourceId,
					}
                })
            } else if(item.source == '4'){
                getyyDetail({id:item.sourceId}).then( res => {
                    this.$router.push({
                        path:'/reservation/appointmentDetails',
                        query:{
                            date:res.data.appointmentDate,
                            counselorId:res.data.counselorId,
                            modelDetailId:res.data.modelDetailId,
                        }
                    })
                })

            } else if(item.source == '7'){
                this.$router.push({
                    path:'/testTask/PsychologicalWork/crisisEventDetail',
                    query:{
						id:item.sourceId,
					}
                })
            } else if(item.source == '0'){
                this.$router.push({
					path: "/testTask/consult_talk_detail",
					query: {
						detailType: "0",
						id:item.sourceId
					}
				});
            } else if(item.source == '9'){
                setStorage('interVenData',JSON.stringify(item))
                this.$router.push({
                    path:'/intervene/addIntervention',
                    query:{
                        handleType:'noBatch',
                        isEdit:false
                    }
                })
            } else if(item.source == '10'){
                setStorage('interVenData',JSON.stringify(item))
                this.$router.push({
                    path:'/aiMonitoringCenter/aiwarningDeatil',
                    query:{
                        id:item.sourceId,
                        
                    }
                })
            }


         
        },
        agree(){
             this.$confirm('审核通过后该人员将解除所有的危机记录, 请确认是否出库?', '提示', {
                title:'审核通过',
                confirmButtonText: '同意出库',
                cancelButtonText: '取消',
                type: 'warning'
                }).then(() => {
                this.$message({
                    type: 'success',
                    message: '审核成功!'
                });
                }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '已取消审核'
                });          
                });
        },
        refuse(){
            this.$prompt('请输入审核不通过原因', '提示', {
                title:'审核不通过',
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                inputValidator: (type) => {
                    if(type === null){
                        return false
                    }
                    return true
                },
                inputErrorMessage: '请输入审核不通过原因'
                }).then(({ value }) => {
                
                }).catch(() => {       
                });
        },
        search(){
            this.getData()
        },
        reset(){
            this.queryParams.time = ''
            this.queryParams.source = ''
            this.getData()
        },
        BatchInter(){
			localStorage.setItem("tableCheckedVal", JSON.stringify(this.tableCheckedVal));
			this.$router.push({
				path:'addIntervention',
				query:{
					handleType:'noBatch'
				}
			})
		},
        getData(){
            let crisisLibraryId = this.$route.query.id
            let data = {
                crisisLibraryId,
                source:this.queryParams.source,
                time:this.queryParams.time,
                mode:0
            }
            this.loading = true
            getDEtailPro(data).then(res => {
                let arr = []
                if(res.data.releasedRecords.length>0){
                    let num = res.data.releasedRecords[res.data.releasedRecords.length - 1].sort
                    for(let i = 0; i <= num; i++) {
                        let arr2 = []
                        res.data.releasedRecords.forEach(item => {
                            if(item.sort == i){
                                arr2.push(item)
                            }
                        });
                        arr.push(arr2)
                    }  
                    arr.forEach((item,index) => {
                        if(!this.isCreatedBy(item)){
                           arr.splice(index,1) 
                        }
                    })        
                    this.dataList1 = arr                    
                } else {
                    this.dataList1 = []
                }
                if(res.data.unresolvedRecords.length>0){
                    this.dataList2 = res.data.unresolvedRecords
                    this.dataList2.forEach((item,index) => {
                        if(!this.isCreatedBy(item)){
                            this.dataList2.splice(index,1)
                        }
                    })
                    this.showTopList = this.dataList2.slice(0,2)
                } else {
                    this.dataList2 = []
                    this.showTopList = []
                }
                this.loading = false
            }).catch(err => {
                
            })
        },
        expand(){
            this.showAll = !this.showAll 
            if(!this.showAll){
                this.showTopList = this.dataList2.slice(0,2)
            } else {
                this.showTopList = this.dataList2
            }
        },
        expandBottomAdd(index1){
            this.indexList.push(index1)
        },
        expandBottomRemove(index1){
            let index = this.indexList.indexOf(index1)
            this.indexList.splice(index,1)
        },
        publiceClick(status,item){
            this.$confirm('确定修改该记录的隐私状态?', '提示', {
                confirmButtonText: '确认',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                let data = {
                    privacyStatus:'',
                    id:item.id
                }
                if(status == 0){
                    data.privacyStatus = 1
                } else {
                    data.privacyStatus = 0
                }
                editRecordDetail(data).then(res => {
                    this.$message.success('操作成功')
                    this.getData()
                })

            }).catch(() => {});
        },
        downLoadRecord(item, index) {
            window.open(item.attachment.split(',')[index], "_self");
        },
    },
    mounted(){
        this.getData()
        this.getSourceList()
    }
}
</script>

<style scoped>
.topLine{
    width: 1px;
    height: 80px;
    background-color: #409EFF;
    margin-left: 9.95%;
    position: relative;
    margin-top: 20px;
}
.everyAnnex{
    cursor: pointer;
}
.noData{
    font-size: 25px;
    color: #999;
    text-align: center;
    padding-top: 200px
}
.bottomMargin{
    margin-top: 25px;
    border: 1px solid #9FCEFF;
    border-radius: 4px;
    background-color: #EBF5FF;
}
.bottomBox{
    padding: 25px 20px;
    display: flex;
    align-items: center;
    position: relative;

}
.bottomBoxItem{
    color: #999;
    padding-right: 30px;
    font-size: 14px;
}
.iconBox{
    position: absolute;
    top: 10px;
    right: 64px;
    width: 25px;
    height: 25px;
    text-align: center;
    border: 1px solid #000;
    line-height: 1.8;
    border-radius: 50%;
    padding:4px 0 0 4px
}
.iconBox1{
    position: absolute;
    top: 10px;
    right: 64px;
    width: 25px;
    height: 25px;
    text-align: center;
    border: 1px solid #000;
    line-height: 1.7;
    border-radius: 50%
}
.linkIconBox{
    position: absolute;
    top: 23px;
    right: 125px;
    text-align: center;
    display: flex;
    align-items: center;
    font-size: 18px;
    color: #999;
}
.iconBoxBottom{
    position: absolute;
    top: 23px;
    right: 64px;
    width: 25px;
    height: 25px;
    text-align: center;
    border: 1px solid #000;
    line-height: 1.8;
    border-radius: 50%;
    border: 1px solid #3794FE;
    background-color: #EBF5FF;
}
.iconBoxBottom1{
    position: absolute;
    top: 23px;
    right: 64px;
    width: 25px;
    height: 25px;
    text-align: center;
    border: 1px solid #000;
    line-height: 1.7;
    border-radius: 50%;
    border: 1px solid #3794FE;
    background-color: #EBF5FF;
}

@keyframes backgroundGradient {
  0% {
    background-color: rgba(255, 255, 255, 0);
  }
  50%{
    background-color: #9FCEFF
  }
  100% {
    background-color: rgba(255, 255, 255, 0);;
  }
}
.quan1{
    width: 21px;
    height: 21px;
    border-radius: 50%;
    position: absolute;
    top: -5px;
    left: -10px;
    /* background-color: #9FCEFF; */
     animation: backgroundGradient 2s infinite;
}
.dian1{
    width: 11px;
    height: 11px;
    margin: 5px;
    background-color: #409EFF;
    border-radius: 50%;
}
.quan{
    width: 21px;
    height: 21px;
    border-radius: 50%;
    position: absolute;
    top: 0px;
    left: -11px;
    background-color: #409EFF;
}
.dian{
    width: 15px;
    height: 15px;
    margin: 3px;
    background-color: #fff;
    border-radius: 50%;
}
.btnPosition{
    position:absolute;
    top: 19px;
    right: 65px;
}
.contentBox{
    position: relative;
    height: calc(100vh - 134px);
}
.formBox1{
    height: 84%;
    width: 100%;
    overflow-y: auto;
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none;
}
.formBox1::-webkit-scrollbar {
  display: none; /* Safari and Chrome */
}
.typeBox{
    display: flex;
    color: #999;
    width: 100%;
    position: relative;
}
.type0{
    display: flex;
    padding: 5px 20px;
    width: 70%;
    border-left: 1px solid #ccc;
    flex-wrap: wrap;
    font-size: 14px;
}
.type1{
    padding: 0 20px 10px;
    width: 70%;
    border-left: 1px solid #409EFF;
    font-size: 14px;
    position: relative;
}
.type2{
    padding: 0 20px 10px;
    width: 70%;
    border-left: 1px solid #409EFF;
    font-size: 14px;
    position: relative;
}
.type1-1{
    display: flex;
    flex-wrap: wrap;
}
.typeTimeBox{
    width: 10%;
    padding: 0 10px 5px;
    font-size: 14px;
}
.typeBtn11{
    padding-top: 7px;
    width: 23%;
    display: flex;
    align-items: center;
    font-size: 14px;
}
.contentPadd{
    padding-right: 30px;
    padding-top: 8px;
    color:#666
}
.nameBox{
    color:#333;
    /* padding-bottom: 10px; */
    font-size: 14px;
}
</style>