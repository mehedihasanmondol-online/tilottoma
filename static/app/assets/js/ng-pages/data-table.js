// data tables
app.register.controller("data_table",['$scope','$http','$rootScope','service','$location','$route','$timeout','$routeParams',function ($scope,$http,$rootScope,service,$location,$route,$timeout,$routeParams) {
    Models.data_table_resource(function () {
        Models.handlebars_resource(function () {
            Models.get_basic_info($http,$rootScope,function (basic_info) {
                $scope.$applyAsync(function () {
                    $timeout(function () {
                        let branch_id = basic_info.logged_branch_id;
                        $scope.columnDefs = [];
                        $scope.order = [];
                        let page_name = Models.page_name($location);
                        if (page_name === "items"){
                            $scope.query_data = {
                            };
                            $scope.page_title = "Products";
                            $scope.collection_name = "items";
                            $scope.columnDefs = [
                                {
                                    targets:-1,
                                    render:function (data) {
                                        let html = $(".item-action").html();
                                        let logged_user_type = Models.logged_user_type($rootScope);
                                        data.logged_user_type = logged_user_type;
                                        let template = Handlebars.compile(html)(data);
                                        return template;
                                    },
                                    orderable:false
                                }
                            ];
                            $scope.table_columns_format = [
                                {
                                    label:"name",
                                    name:"Product name"
                                },
                                {
                                    label:"additional_tag",
                                    name:"Size/Color"
                                },
                                {
                                    label:"model_number",
                                    name:"Model number"
                                },


                                {
                                    label:"default_unit_name",
                                    name:"Unit"
                                },

                                {
                                    label:"time",
                                    name:"Time"
                                },

                                {
                                    label:null,
                                    name:"Action"
                                },

                            ];
                        }
                        else if (page_name === "branch-items"){
                            $scope.query_data = {
                                add_to_branch:true
                            };
                            $scope.page_title = "Delivery center items";
                            $scope.collection_name = "items";
                            $scope.columnDefs = [
                                {
                                    targets:-1,
                                    render:function (data) {
                                        let html = $(".item-add-action-template").html();
                                        html = Models.compiler(html,data);
                                        return html;
                                    },
                                    orderable:false
                                },

                                {
                                    targets:4,
                                    render:function (data,type,row) {
                                        if (row.branch_item_id){
                                            return "Added";
                                        }

                                    },
                                    orderable:false
                                },




                            ];
                            $scope.table_columns_format = [
                                {
                                    label:"name",
                                    name:"Item name"
                                },
                                {
                                    label:"additional_tag",
                                    name:"Size/Color"
                                },
                                {
                                    label:"model_number",
                                    name:"Model number"
                                },
                                {
                                    label:"default_unit_name",
                                    name:"Unit"
                                },

                                {
                                    label:null,
                                    name:"Status"
                                },

                                {
                                    label:null,
                                    name:"Action"
                                },

                            ];
                        }


                        else if (page_name === "customers"){

                            $scope.query_data = {};
                            $scope.page_title = "Customers";
                            $scope.collection_name = "customers";
                            $scope.columnDefs = [
                                {
                                    targets:-1,
                                    render:function (data) {
                                        let id_type = Models.id_type_name(data.user_id,$rootScope);
                                        data.user_type = id_type;
                                        let html = $(".customer-vendor-action").html();
                                        let logged_user_type = Models.logged_user_type($rootScope);
                                        data.logged_user_type = logged_user_type;
                                        let template = Handlebars.compile(html)(data);
                                        return template;
                                    },
                                    orderable:false
                                }
                            ];

                            $scope.table_columns_format = [

                                {
                                    label:"name",
                                    name:"Name"
                                },

                                {
                                    label:"member_id",
                                    name:"Member id"
                                },
                                {
                                    label:"mobile",
                                    name:"Mobile"
                                },


                                {
                                    label:"time",
                                    name:"Time"
                                },

                                {
                                    label:null,
                                    name:"Action"
                                },

                            ];
                        }
                        else if (page_name === "companies"){

                            $scope.query_data = {
                                "sql":"where customer_vendors.user_id like :user_type",
                                "sql_data": {
                                    ":user_type": Models.id_type("customer",$rootScope)+"%"
                                },
                                "companies": true
                            };
                            $scope.page_title = "Companies";
                            $scope.collection_name = "customer_vendors";
                            $scope.columnDefs = [
                                {
                                    targets:4,
                                    render:function (data) {
                                        let html = $(".db-update-action").html();
                                        let template = Handlebars.compile(html)(data);
                                        return template;
                                    },
                                },
                                {
                                    targets:5,
                                    render:function (data) {
                                        let html = $(".company-activity").html();
                                        let template = Handlebars.compile(html)(data);
                                        return template;
                                    },
                                },

                                {
                                    targets:3,
                                    render:function (data,type,row) {
                                        let link_type = null;
                                        if (row.referrer_member_id){
                                            let user_type = Models.id_type_name(row.referrer_user_id,$rootScope);
                                            if (user_type === "customer"){
                                                link_type = "company";
                                            }
                                            else{
                                                link_type = "profile";
                                            }
                                        }
                                        row.link_type = link_type;
                                        let html = $(".referrer-link").html();
                                        let template = Handlebars.compile(html)(row);
                                        return template;
                                    },
                                    orderable:false
                                },
                                {
                                    targets:0,
                                    render:function (data,type,row) {
                                        let main_domain = Models.main_domain($rootScope);
                                        let site_protocol = Models.site_protocol($rootScope);
                                        let company_link = site_protocol + "://" + row.sub_domain + "." + main_domain;
                                        row.company_link = company_link;
                                        let html = $(".company-link").html();
                                        let template = Handlebars.compile(html)(row);
                                        return template;
                                    },
                                },
                                {
                                    targets:-1,
                                    render:function (data) {
                                        let id_type = Models.id_type_name(data.user_id,$rootScope);
                                        data.user_type = id_type;
                                        let html = $(".company-action").html();
                                        let template = Handlebars.compile(html)(data);
                                        return template;
                                    },
                                    orderable:false
                                }


                            ];
                            if (!Models.connection){
                                $scope.columnDefs.push({
                                    targets:2,
                                    orderable:false
                                });
                                $scope.columnDefs.push({
                                    targets:6,
                                    orderable:false
                                });

                            }
                            $scope.table_columns_format = [
                                {
                                    label:"name",
                                    name:"Company name"
                                },
                                {
                                    label:"mobile",
                                    name:"Phone"
                                },
                                {
                                    label:"date_of_registration",
                                    name:"Date of reg"
                                },
                                {
                                    label:"referrer_mobile",
                                    name:"Ref phone"
                                },
                                {
                                    label:"database_update",
                                    name:"DB update"
                                },


                                {
                                    label:"active",
                                    name:"Status"
                                },
                                {
                                    label:"business_category_name",
                                    name:"Business category"
                                },

                                {
                                    label:null,
                                    name:"Action"
                                },


                            ];
                        }
                        else if (page_name === "payment-reconciliations"){
                            $scope.query_data = {
                                bank_reconciliation:true
                            };
                            $scope.page_title = "Payment reconciliations";
                            $scope.collection_name = "payments";
                            $scope.columnDefs = [
                                {
                                    targets:-1,
                                    render:function (data) {
                                        let html = $(".payment-request-action").html();
                                        let template = Handlebars.compile(html)(data);
                                        return template;
                                    },
                                    orderable:false
                                },
                                {
                                    targets:-3,
                                    render:function (data) {
                                        let status = Number(data);
                                        let result = "Pending";
                                        if (status === 1){
                                            result = "Honored";
                                        }
                                        if (status === 3){
                                            result = "Canceled";
                                        }
                                        return data = result;

                                    },
                                },
                                {
                                    targets:0,
                                    render:function (data,type,row) {
                                        let html = $(".payment-request-sender").html();
                                        let template = Handlebars.compile(html)(row);
                                        return template;
                                    }
                                },



                            ];
                            $scope.table_columns_format = [
                                {
                                    label:"sender_name",
                                    name:"To"
                                },
                                {
                                    label:"bank_name",
                                    name:"Bank name"
                                },
                                {
                                    label:"amount",
                                    name:"Amount."
                                },

                                {
                                    label:"date",
                                    name:"Date"
                                },
                                {
                                    label:"transaction_number",
                                    name:"Tnx/Check Number"
                                },
                                {
                                    label:"note",
                                    name:"Note"
                                },
                                {
                                    label:"active",
                                    name:"Status"
                                },
                                {
                                    label:"time",
                                    name:"Time"
                                },

                                {
                                    label:null,
                                    name:"Action"
                                },

                            ];
                        }
                        else if (page_name === "mobile-bank-reconciliations"){
                            $scope.query_data = {
                                mobile_bank_reconciliation:true
                            };
                            $scope.page_title = "Mobile bank reconciliations";
                            $scope.collection_name = "payment_requests";
                            $scope.columnDefs = [
                                {
                                    targets:-1,
                                    render:function (data) {
                                        let html = $(".payment-request-action").html();
                                        let template = Handlebars.compile(html)(data);
                                        return template;
                                    },
                                    orderable:false
                                },
                                {
                                    targets:-3,
                                    render:function (data) {
                                        let status = Number(data);
                                        let result = "Pending";
                                        if (status === 1){
                                            result = "Honored";
                                        }
                                        if (status === 3){
                                            result = "Canceled";
                                        }
                                        return data = result;

                                    },
                                },
                                {
                                    targets:0,
                                    render:function (data,type,row) {
                                        let html = $(".payment-request-sender").html();
                                        let template = Handlebars.compile(html)(row);
                                        return template;
                                    },
                                    orderable:false
                                },



                            ];
                            $scope.table_columns_format = [
                                {
                                    label:"sender_name",
                                    name:"To"
                                },
                                {
                                    label:"bank_name",
                                    name:"Bank name"
                                },
                                {
                                    label:"amount",
                                    name:"Amount."
                                },
                                {
                                    label:"transaction_number",
                                    name:"Transaction number"
                                },
                                {
                                    label:"note",
                                    name:"Note"
                                },
                                {
                                    label:"active",
                                    name:"Status"
                                },
                                {
                                    label:"time",
                                    name:"Time"
                                },

                                {
                                    label:null,
                                    name:"Action"
                                },

                            ];
                        }

                        else if (page_name === "bank-cashes"){
                            $scope.query_data = {

                            };
                            $scope.page_title = "Bank cashes";
                            $scope.collection_name = "bank_cashes";
                            $scope.columnDefs = [
                                {
                                    targets:-1,
                                    render:function (data) {
                                        let html = $(".bank-cash-action").html();
                                        let template = Handlebars.compile(html)(data);
                                        return template;
                                    },
                                    orderable:false
                                },
                            ];
                            $scope.table_columns_format = [
                                {
                                    label:"name",
                                    name:"Name"
                                },

                                {
                                    label:"balance",
                                    name:"Balance"
                                },

                                {
                                    label:"time",
                                    name:"Time"
                                },
                                {
                                    label:null,
                                    name:"Action"
                                },

                            ];
                        }
                        else if (page_name === "branch-bank-cashes"){
                            $scope.query_data = {
                                branch_permission:true
                            };
                            $scope.page_title = "Branch bank cashes";
                            $scope.collection_name = "bank_cashes";
                            $scope.columnDefs = [
                                {
                                    targets:-1,
                                    render:function (data) {
                                        // console.log(data);
                                        let html = $(".bank-cash-permission").html();
                                        html = Models.compiler(html,data);
                                        return html;
                                    },
                                    orderable:false
                                },

                            ];
                            $scope.table_columns_format = [
                                {
                                    label:"name",
                                    name:"Bank name"
                                },
                                {
                                    label:"account_number",
                                    name:"Account number"
                                },


                                {
                                    label:"balance",
                                    name:"Balance"
                                },

                                {
                                    label:"time",
                                    name:"Time"
                                },
                                {
                                    label:null,
                                    name:""
                                },

                            ];
                        }
                        else if (page_name === "business-categories"){
                            $scope.query_data = {};
                            $scope.page_title = "Business categories";
                            $scope.collection_name = "business_categories";
                            $scope.columnDefs = [
                                {
                                    targets:-1,
                                    render:function (data) {
                                        let html = $(".business-category-action-template").html();
                                        let template = Handlebars.compile(html)(data);
                                        return template;
                                    },
                                    orderable:false
                                },
                            ];

                            $scope.table_columns_format = [
                                {
                                    label:"name",
                                    name:"Name"
                                },

                                {
                                    label:"time",
                                    name:"Time"
                                },
                                {
                                    label:null,
                                    name:"Action"
                                },

                            ];
                        }
                        else if (page_name === "home" || page_name === "dashboard" || page_name === "" ){

                            $scope.query_data = {
                            };
                            $scope.page_title = "Documents flow";
                            $scope.collection_name = "documents";
                            $scope.columnDefs = [
                                {
                                    targets:-1,
                                    render:function (data) {
                                        let date_string = moment(data).format('h:mm:ss a');
                                        return date_string;
                                    },
                                },
                                {
                                    targets:4,
                                    render:function (data,type,row) {
                                        let html = $(".document-status-template").html();
                                        let template = Handlebars.compile(html)(row);
                                        return template;
                                    },
                                    orderable:false
                                },
                                {
                                    targets:3,
                                    render:function (data) {
                                        let currency = Models.software_setting_by_key("currency",$rootScope);
                                        let amount =  data + " "+ currency;
                                        if (data){
                                            data = amount;
                                        }
                                        return data;

                                    },
                                    orderable:false
                                },

                                {
                                    targets:0,
                                    render:function (data,type,row) {
                                        let html = $(".document-link").html();
                                        let template = Handlebars.compile(html)(row);
                                        return template;
                                    },
                                    orderable:false
                                },


                            ];
                            $scope.table_columns_format = [
                                {
                                    label:"member_id",
                                    name:"DocumentType id"
                                },
                                {
                                    label:"type_option_name",
                                    name:"Type"
                                },
                                {
                                    label:"sales_person_name",
                                    name:"Person"
                                },
                                {
                                    label:"net_payable_amount",
                                    name:"Amount"
                                },



                                {
                                    label:"payment_status",
                                    name:"Status"
                                },
                                {
                                    label:"time",
                                    name:"Time"
                                },

                            ];
                        }




                        // make table required format
                        $scope.column_format = [];
                        let i = 0;
                        for(let item of $scope.table_columns_format){
                            let ob = {
                                data:item.label
                            };
                            if (item.label === null){
                                ob.defaultContent = "";
                            }
                            // if label is time sortable by time assign
                            if (Models.connection) {
                                if (item.label === "time" || item.label === "date_of_registration") {
                                    $scope.order = [[i, 'desc']]
                                }
                            }
                            if (!Models.connection){
                                if (item.label === "time"){
                                    $scope.order = [[i,'desc']]
                                }
                            }

                            $scope.column_format.push(ob);
                            i++;
                        }
                        let data = {
                            "columns": "*",
                            "sql":"",
                            "sql_data": {},
                            "table_name":$scope.collection_name,
                            "data_table":true
                        };

                        Object.assign(data,$scope.query_data);
                        let data_object = Models.retrive_request_object("request_data_list()");
                        data_object['query_data']=JSON.stringify(data);
                        // console.log(data_object);
                        // let form_data = Models.form_data_maker("",data_object);
                        $timeout(function () {
                            let options = {
                                "processing": true,
                                "serverSide": true,
                                "ajax":{
                                    url:"request",
                                    data:data_object,
                                },
                                "columns":$scope.column_format,
                                "columnDefs":$scope.columnDefs,
                                "order":$scope.order,
                                pressExport:function (e, dt, node, config) {
                                    let params = dt.ajax.params();
                                    let options = {
                                        table_name:$scope.collection_name,
                                        limit:0,
                                        skip:params.start,
                                        data:{
                                            title:$scope.page_title,
                                        },
                                    };
                                    // if (params.order){
                                    //     let order_column = params.order[0];
                                    //     let order_column_name = params.columns[order_column.column].data;
                                    //     let order_dir = order_column.dir;
                                    //     options.data.order_column = order_column_name;
                                    //     options.data.order_dir = order_dir;
                                    // }

                                    Models.export_data_from_data_table($http,options);
                                },
                                onTableInit:function (table) {

                                    let button_template = $(".add-button").html();
                                    let button_list = Models.list_of_add_buttons();
                                    let button_data = Models.filter_in_array(button_list,{label:page_name});
                                    if (button_template !== undefined && button_data){
                                        let button_html = Models.compiler(button_template,button_data);
                                        $(".dt_colVis_buttons .btn-group").append(button_html);
                                    }
                                    $timeout(function () {
                                        $(".dataTables_filter [type='search']").attr("placeholder", "Search...");
                                    },500);

                                    if (page_name === 'warehouse-items'){
                                        let template = $(".ware-house-template").html();
                                        if (template !== undefined){
                                            $(".dt_colVis_buttons").append(template);
                                            Models.custom_selectize(".ware-house-selectize",{
                                                onInitialize:function () {
                                                    let instance = this;
                                                    Models.request_sender($http,"get","ware_houses",function (response) {
                                                        if (response.find_data !== undefined){
                                                            let i = 0;
                                                            for(let item of response.find_data){
                                                                instance.addOption({
                                                                    label:item.name,
                                                                    value:item.user_id
                                                                });

                                                                if ($routeParams.ware_house_id === undefined){
                                                                    if(!i){
                                                                        instance.setValue(item.user_id,"silent");
                                                                    }
                                                                }
                                                                else{
                                                                    instance.setValue($routeParams.ware_house_id,"silent");
                                                                }

                                                                i++;
                                                            }
                                                        }
                                                    })
                                                },
                                                onChange:function (value) {
                                                    if (value !== ''){
                                                        $scope.$apply(function () {
                                                            $location.path("/warehouse-items/"+value);
                                                        });

                                                    }
                                                }
                                            });
                                        }
                                    }
                                    else if(page_name === 'branch-items'){
                                        let button_template = $(".branch-item-display-template").html();
                                        $(".dt_colVis_buttons .btn-group").append(button_template);

                                        let columns_numbers = [3];
                                        function columns_visible(){
                                            for(let column_number of columns_numbers){
                                                table.column(column_number).visible(true);
                                            }
                                        }
                                        function columns_disable(){
                                            for(let column_number of columns_numbers){
                                                table.column(column_number).visible(false);
                                            }
                                        }
                                        columns_disable();
                                        $("#page_content").on("click",".view-mode",function () {
                                            columns_disable();
                                        });
                                        $("#page_content").on("click",".input-mode",function () {
                                            columns_visible();
                                        });




                                    }
                                    else if(page_name === 'home' || page_name === 'dashboard' || page_name === '' ){
                                        let button_template = $(".full-screen-action").html();
                                        $(".dt_colVis_buttons").append(button_template);
                                        altair_helpers.full_screen("#table_full_screen_toggle",".documents-flow-table #page_content_inner");
                                        let table_load_interval;
                                        function table_load_on() {
                                            table_load_interval = setInterval(function () {
                                                table.draw();
                                            },10000);
                                            Models.intervals.push({
                                                key:"dashboard_documents_table",
                                                id:table_load_interval
                                            });
                                        }
                                        function table_load_off(){
                                            clearInterval(table_load_interval);
                                        }
                                        table_load_on();
                                        $("#page_content").on("mouseover",".documents-flow-table #page_content_inner",function () {

                                            table_load_off();
                                        });
                                        $("#page_content").on("mouseout",".documents-flow-table #page_content_inner",function () {
                                            table_load_on();
                                        });



                                    }


                                }
                            };
                            let table = altair_datatables.dt_tableHeeshab(options);
                            if (table !== undefined){
                                let container = table.table_container;
                                table.on("draw",function (e,dt) {
                                    // console.log(dt.json);
                                    // let params = table.ajax.params();

                                    if ($(".item-unit:visible").length){
                                        Models.custom_selectize(".item-unit");
                                        altair_md.checkbox_radio();
                                    }
                                    else if ($(".bank-cash-permission-checkbox:visible").length){
                                        Models.init_requirement();
                                    }

                                    if (page_name === "branch-items" || page_name === "warehouse-items" ){
                                        let action_column = container.find("thead tr:first th:last");
                                        let mark_template = $(".mark-action-template").html();
                                        let footer_action_column = container.find("tfoot tr:first th:last");
                                        action_column.html(mark_template);
                                        footer_action_column.html(mark_template);
                                        let mark_save_button = $(".mark-save-button").html();
                                        footer_action_column.append(mark_save_button);
                                    }
                                    else if (page_name === 'sms-logs'){
                                        $timeout(function () {
                                            $('.more_content').readmore({
                                                speed: 100,
                                                collapsedHeight: 40,
                                                heightMargin: 16,
                                                moreLink: '<a href="#">Read More</a>',
                                                lessLink: '<a href="#">Close</a>',
                                                embedCSS: true,
                                                blockCSS: 'display: block; width: 100%;',
                                                startOpen: false,
                                                blockProcessed: function() {},
                                                beforeToggle: function(){},
                                                afterToggle: function(){}
                                            });
                                        });

                                    }

                                    if (page_name === "registration-requests"){
                                        let clipboard = new ClipboardJS('.copy-btn');
                                        clipboard.on('success', function(e) {
                                            Models.notify("Copied");
                                            e.clearSelection();
                                        });

                                    }

                                });
                                container.on("click",".delete",function () {
                                    let row = table.row( $(this).closest("tr") );
                                    let data = row.data();
                                    let id = data.id;
                                    let user_id_collection_names = ['customers','vendors'];
                                    if (user_id_collection_names.indexOf($scope.collection_name) !== -1){
                                        id = data.user_id;
                                    }
                                    else if($scope.collection_name === "items"){
                                        id = data.item_id;
                                    }

                                    let table_name = $scope.collection_name;
                                    let logged_user_type = Models.logged_user_type($rootScope);
                                    if (logged_user_type !== "system_designer"){
                                        Models.delete_confirm(function () {
                                            let form_content = $(".modal-with-delete-reason");
                                            let password = form_content.find("[name='password']").val();
                                            let reason = form_content.find("[name='reason']").val();
                                            let password_confirm_data = {
                                                data:{
                                                    password:password,
                                                    reason:reason,
                                                }
                                            };
                                            Models.request_sender($http,"get","password_checker",function (response) {
                                                if (response.status){
                                                    Models.request_sender($http,"other","deleter",function (data) {
                                                        if (data.status){
                                                            let delete_type = "";

                                                            if ($scope.collection_name === "items"){
                                                                delete_type = "item_delete";
                                                            }
                                                            else if (page_name === "customers"){
                                                                delete_type = "customer_delete";
                                                            }
                                                            else if (page_name === "vendors"){
                                                                delete_type = "vendor_delete";
                                                            }

                                                            password_confirm_data.data.table_name = table_name;
                                                            password_confirm_data.data.affected_id = id;
                                                            password_confirm_data.data.delete_type = delete_type;
                                                            Models.request_sender($http,"post","add_delete_reason",function (reason_response) {
                                                                if(reason_response.status){

                                                                }
                                                            },[],password_confirm_data);


                                                            row.remove().draw(false);
                                                            Models.set_offline_connection($rootScope,function (connection) {
                                                                connection.remove({
                                                                    from:table_name,
                                                                    where:{
                                                                        id:Number(id)
                                                                    }
                                                                }).then(function (row_deleted) {

                                                                }).catch(function (error) {
                                                                    Models.notify(error.message)
                                                                });
                                                            });
                                                        }
                                                    },["'"+table_name+"'",id]);
                                                }
                                            },[],password_confirm_data);

                                        },function () {

                                        },{onModalShow:function (modal) {
                                                $(".modal-with-delete-reason").css({"font-size":"14px"});
                                                Models.init_requirement();
                                            }});
                                    }
                                    else{
                                        Models.confirm(function () {

                                            Models.request_sender($http,"other","deleter",function (data) {
                                                if (data.status){
                                                    row.remove().draw(false);

                                                }
                                            },["'"+table_name+"'","'"+id+"'"]);
                                        });

                                    }


                                });
                                container.on("click",".mark-all",function () {
                                    container.find("tbody .add-item-to-branch").addClass("uk-hidden");
                                    container.find("tbody .mark-checkbox").removeClass("uk-hidden");
                                    container.find("tbody .mark-checkbox").each(function() {
                                        let check_box = $(this).find("input");
                                        check_box.iCheck('check');
                                    });
                                    container.find(".save-marked").removeClass("uk-hidden");
                                    container.find(".unmark-all").removeClass("uk-hidden");

                                });
                                container.on("click",".unmark-all",function () {
                                    container.find("tbody .add-item-to-branch").removeClass("uk-hidden");
                                    container.find("tbody .mark-checkbox").addClass("uk-hidden");
                                    container.find("tbody .mark-checkbox").each(function() {
                                        let check_box = $(this).find("input");
                                        check_box.iCheck('uncheck');
                                    });

                                    container.find(".save-marked").addClass("uk-hidden");
                                    container.find(".unmark-all").addClass("uk-hidden");
                                });

                                container.on("change",".mark-checkbox",function () {
                                    let total_checked = 0;
                                    container.find(".mark-checkbox").each(function () {
                                        if ($(this).find("input").prop("checked")){
                                            total_checked++;
                                        }
                                    });

                                    if (total_checked){
                                        $(".save-marked").removeClass("uk-hidden");

                                    }
                                    else{
                                        $(".save-marked").addClass("uk-hidden");
                                    }

                                });

                                container.on("click",".save-marked",function () {
                                    let form_data = [];
                                    container.find("tbody tr").each(function () {
                                        let this_row = $(this);
                                        let checkbox = this_row.find(".mark-checkbox input").prop("checked");
                                        if (checkbox){
                                            let price = this_row.find("[name='price']").val();
                                            let quantity = this_row.find("[name='quantity']").val();
                                            let date = this_row.find("[name='date']").val();
                                            let unit = this_row.find(".item-unit").val();
                                            let row_data = table.row( this_row ).data();
                                            let item_id = row_data.item_id;
                                            let branch_item_id = row_data.branch_item_id;
                                            let default_unit_id = row_data.default_unit_id;
                                            let assign = 0;
                                            if (row_data.branch_item_id){
                                                assign = 1;
                                            }
                                            console.log(row_data);
                                            form_data = form_data.concat([
                                                {
                                                    name:"price[]",
                                                    value: price
                                                },
                                                {
                                                    name:"quantity[]",
                                                    value: quantity
                                                },
                                                {
                                                    name:"date[]",
                                                    value: date
                                                },
                                                {
                                                    name:"unit[]",
                                                    value: unit
                                                },
                                                {
                                                    name:"item_id[]",
                                                    value: item_id
                                                },
                                                {
                                                    name:"assign[]",
                                                    value: assign
                                                },
                                                {
                                                    name:"default_unit_id[]",
                                                    value: default_unit_id
                                                },
                                                {
                                                    name:"branch_item_id[]",
                                                    value: branch_item_id
                                                },



                                            ])
                                        }

                                    });
                                    let other_options = {
                                        data_list:form_data
                                    }

                                    if (!form_data.length){
                                        Models.notify("At least 1 item required");
                                        return;
                                    }
                                    Models.confirm(function () {
                                        Models.request_sender($http,"post","add_item_to_branch_multiple",function (response) {
                                            if (response.status){
                                                Models.notify("Add to store done.");
                                                table.draw(false);
                                                if (Models.is_offline_permission($rootScope)){
                                                    // save the new data into offline database
                                                    Models.set_offline_connection($rootScope,function (connection) {
                                                        let branch_items = response.offline_branch_items_info;
                                                        Models.insert_multiple_offline_data(connection,"branch_items",branch_items,function (status,error) {
                                                            if (!status){
                                                                Models.notify(error);
                                                            }

                                                        });


                                                    });
                                                }
                                            }
                                            else{
                                                Models.notify("Data initiate failed");
                                            }
                                        },[],other_options);
                                    })
                                });

                                container.on("click",".add-item-to-branch",function () {
                                    let this_tr =$(this).closest("tr");
                                    let row = table.row( this_tr );
                                    Models.confirm(function () {
                                        let data = row.data();
                                        let item_id = data.item_id;
                                        let branch_item_id = data.branch_item_id;
                                        let user_item_id = data.user_item_id;
                                        let quantity = this_tr.find("[name='quantity']").val();
                                        let item_unit = this_tr.find("[name='item_unit']").val();
                                        let date = this_tr.find("[name='date']").val();
                                        let price = this_tr.find("[name='price']").val();
                                        let assign = 0;
                                        if (data.stock){
                                            assign = 1;
                                        }

                                        let other_option= {
                                            data:{
                                                item_id:item_id,
                                                quantity:quantity,
                                                item_unit:item_unit,
                                                date:date,
                                                assign:assign,
                                                price:price,
                                                branch_item_id:branch_item_id
                                            }
                                        };
                                        let request_name = "add_item_to_branch";
                                        if (page_name === 'warehouse-items'){
                                            request_name = "add_item_to_ware_house";
                                            let ware_house_id = $(".ware-house-selectize").val();
                                            if (ware_house_id !== ''){
                                                other_option.data.ware_house_id = ware_house_id;
                                                other_option.data.user_item_id = user_item_id;
                                            }
                                            else{
                                                Models.notify("Select a warehouse");
                                                return false;
                                            }
                                        }
                                        Models.request_sender($http,"post",request_name,function (data) {
                                            if (data.status){
                                                Models.notify("Add to delivery center done.");
                                                table.draw(false);
                                                if (Models.is_offline_permission($rootScope)){
                                                    // save the new data into offline database
                                                    Models.set_offline_connection($rootScope,function (connection) {
                                                        let prepare_data = {
                                                            branch_items: data.offline_branch_item_info,
                                                        };

                                                        Models.insert_offline_data(connection,prepare_data,function (status,error) {
                                                            if (!status){
                                                                Models.notify(error);
                                                            }

                                                        });

                                                    });
                                                }
                                            }
                                        },[],other_option);
                                    });

                                });
                                container.on("ifChanged",".bank-cash-permission-checkbox input",function () {
                                    let check_box = $(this);
                                    let status = check_box.prop("checked");
                                    let this_tr =$(this).closest("tr");
                                    let row = table.row( this_tr );
                                    let data = row.data();
                                    if (status){
                                        status = 1;
                                    }
                                    else{
                                        status = 0;
                                    }
                                    let bank_id = data.bank_id;
                                    let assign = 0;
                                    if (data.branch_id){
                                        assign = 1;
                                    }
                                    let other_option= {
                                        data:{
                                            bank_id:bank_id,
                                            status:status,
                                            assign:assign
                                        }
                                    };

                                    Models.request_sender($http,"post","bank_cash_permission",function (data) {
                                        if (data.status){
                                            Models.notify("Done.");
                                            if (Models.is_offline_permission($rootScope)){
                                                // save the new data into offline database
                                                Models.set_offline_connection($rootScope,function (connection) {
                                                    let prepare_data = {
                                                        bank_cashes: data.offline_bank_info,
                                                    };

                                                    Models.insert_offline_data(connection,prepare_data,function (status,error) {
                                                        if (!status){
                                                            Models.notify(error);
                                                        }

                                                    });

                                                });
                                            }
                                            // table.draw();
                                        }
                                    },[],other_option);

                                });

                                container.on("click",".request-honor,.request-cancel",function () {
                                    let activity_type = 1;
                                    if ($(this).hasClass("request-cancel")){
                                        activity_type = 3;
                                    }
                                    let row = table.row( $(this).closest("tr") );
                                    let data = row.data();
                                    Models.confirm(function () {
                                        let tb_row = $(this).closest("tr");

                                        let other = {
                                            data:{
                                                document_id:data.document_id,
                                                activity:activity_type
                                            }
                                        };
                                        Models.request_sender($http,"update","change_payment_request_status",function (data) {
                                            if (data.status){
                                                table.draw(false);

                                            }

                                        },[],other);
                                    });



                                });
                                container.on("click",".appointment-request-honor,.appointment-request-cancel",function () {
                                    let activity_type = 1;
                                    if ($(this).hasClass("appointment-request-cancel")){
                                        activity_type = 3;
                                    }
                                    let row = table.row( $(this).closest("tr") );
                                    let data = row.data();
                                    Models.confirm(function () {
                                        let tb_row = $(this).closest("tr");

                                        let request_id = data.id;
                                        let other = {
                                            data:{
                                                request_id:request_id,
                                                activity:activity_type
                                            }
                                        };
                                        Models.request_sender($http,"update","change_appointment_request_status",function (data) {
                                            if (data.status){
                                                table.draw(false);
                                            }

                                        },[],other);
                                    });



                                });

                                container.on("click",".db-update",function () {
                                    let row = table.row( $(this).closest("tr") );
                                    let data = row.data();
                                    Models.confirm(function () {
                                        let tb_row = $(this).closest("tr");

                                        let user_id = data.user_id;
                                        Models.request_sender($http,"other","sub_domain_database_update",function (data) {
                                            if (data.status){
                                                table.draw(false);
                                            }

                                        },["'"+user_id+"'"]);
                                    });



                                });
                                container.on("click",".switch-site",function () {
                                    let row = table.row( $(this).closest("tr") );
                                    let data = row.data();
                                    let sub_domain = data.sub_domain;
                                    Models.request_sender($http,"other","authorize_token_generate",function (response) {
                                        if (response.status){
                                            let new_window = window.open(data.company_link+"/switch-site/"+response.token,"_blank");
                                            new_window.focus();
                                        }
                                    },["'"+sub_domain+"'"]);
                                });



                            }

                        });
                    },200)
                });



            });
        })

    });


}]);