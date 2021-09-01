// software settings
app.register.controller("invoice_settings",['$scope','$http','$rootScope','service','$location','$route','$timeout','$routeParams',function ($scope,$http,$rootScope,service,$location,$route,$timeout,$routeParams) {
    $scope.is_main_domain = false;
    $scope.is_sub_domain = false;
    Models.get_basic_info($http,$rootScope,function (basic_info) {
        $scope.is_main_domain = Models.is_main_domain($rootScope);
        if (!$scope.is_main_domain){
            $scope.is_sub_domain = true;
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
    });



}]);