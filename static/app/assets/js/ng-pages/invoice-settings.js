// software settings
app.register.controller("invoice_settings",['$scope','$http','$rootScope','service','$location','$route','$timeout','$routeParams',function ($scope,$http,$rootScope,service,$location,$route,$timeout,$routeParams) {
    $scope.is_main_domain = false;
    $scope.is_sub_domain = false;
    Models.get_basic_info($http,$rootScope,function (basic_info) {
        $scope.is_main_domain = Models.is_main_domain($rootScope);
        if (!$scope.is_main_domain){
            $scope.is_sub_domain = true;
        }
        $scope.days = [];
        $scope.hours = [];
        for (let day = 0 ; day <= 31 ; day++){
            $scope.days.push({
                label:day,
                value:day
            });
        }

        for (let hour = 0 ; hour <= 23 ; hour++){
            $scope.hours.push({
                label:hour,
                value:hour
            });
        }

        Models.request_sender($http,"get","software_info",function (data) {
            $scope.software = data;
            // console.log(data);
            $timeout(function () {
                Models.init_requirement();
                let overlay = altair_md.card_overlay();

                altair_forms.dynamic_fields_2(function () {
                    overlay.rearrange();
                },function () {
                    overlay.rearrange();
                });

                Models.custom_selectize(".day-selectize",{
                    options:$scope.days,
                    onInitialize:function () {
                        this.setValue($(this.$input).attr('data-default-value') || 0);
                    },
                    onFocus:function () {
                        // overlay.rearrange();
                    }
                });
                Models.custom_selectize(".hour-selectize",{
                    options:$scope.hours,
                    onInitialize:function () {
                        this.setValue($(this.$input).attr('data-default-value') || 0);
                    }
                });


            });
        });

        /// update settings
        $scope.submit = function(event){
            let target_elem = $(event.target);
            let this_form = target_elem.closest("form");
            let form_type = this_form.attr("data-type");
            let function_name = "software_info_update";
            let other = {};
            Models.small_loading(target_elem);
            let common_types = ["invoice_delete_hour"];
            let common_index = common_types.indexOf(form_type);
            if(common_index === -1){
                let checkbox_available = this_form.find("[type='checkbox']").length;
                if (checkbox_available){
                    other.form_name = this_form;
                    let active = 0;
                    let status = this_form.find("[name='active']").prop("checked");
                    if (status){
                        active = 1;
                    }
                    let data = {
                        type: "software_"+form_type,
                        value: active,
                    };
                    other.data = data;
                }
                else if (form_type === 'invoice_delete_time'){
                    other.form_name = this_form;
                    let day = this_form.find("select[name='day']").val();
                    let hour = this_form.find("select[name='hour']").val();

                    let cron_day = this_form.find("select[name='cron_day']").val();
                    let cron_hour = this_form.find("select[name='cron_hour']").val();

                    let obj = {
                        day,
                        hour,
                        cron_day,
                        cron_hour
                    };
                    let value = JSON.stringify(obj);
                    let data = {
                        type: "software_"+form_type,
                        value: value,
                    };
                    other.data = data;
                }
            }
            else{
                let value = this_form.find("[name='"+form_type+"']").val();
                other.form_name = this_form;
                let data = {
                    type: "software_"+form_type,
                    value: value
                };
                other.data = data;
            }
            Models.request_sender($http,"update",function_name,function (data) {
                if (data.status){
                    Models.small_loading(target_elem,0,"Updated");
                    if (data.file !== undefined){
                        $scope.software[form_type] = data.file;
                    }
                }
                else{
                    Models.small_loading(target_elem, 0, "Failed");
                }
            },[],other);
        };

        $scope.main_database_backup = function () {
            Models.request_sender($http,'other','main_database_backup',function (data,status) {
                if (data.status){
                    Models.add_action(data,$location);

                    let main_domain = Models.main_domain($rootScope);
                    let site_protocol = Models.site_protocol($rootScope);
                    let link = site_protocol + "://" + main_domain + "/initializer/tilottoma-production.sql";

                    console.log(link);
                    Models.file_downloader($http,{
                        file_path:link,
                        file_name:"Database file "
                    },function () {

                    },true);

                }

            });
        };
    });



}]);