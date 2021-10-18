<?php
    class passed{


        function add_controller($controller_type,$as_this_sub_domain=null,$connection = null,$just_validation = false){
            if ($controller_type == "admin"){
                $request_instance = new Admin();
                return $request_instance->add()->conclusion();
            }
            elseif ($controller_type == "system_designer"){
                $request_instance = new SystemDesigner();
                return $request_instance->add()->conclusion();
            }

            $result = new Debugger();
            return $result->conclusion();
        }

        function add_customer_vendor($user_type="vendor"){

            $result = array();
            if ($user_type == "vendor"){
                $request_instance = new Vendor();
                $result = $request_instance->add()->conclusion();
            }
            elseif ($user_type == "customer"){
                $request_instance = new Customer();
                $result = $request_instance->add()->conclusion();
            }

            return $result;
        }
        function add_tag($type){
            $request_instance = new Tag();
            $tags = $_REQUEST['tags'] ?? '';
            if (gettype($tags) != 'array'){
                $tags = explode(",",$tags);
            }
            return $request_instance->add_multiple($tags,$type)->conclusion();

        }

        function add_delete_reason(){
            return (new DeleteReason())->add()->conclusion();
        }

        function accounts_head_map(){
            $document_type_id = $_REQUEST['document_type_id'] ?? 0;
            $account_id = $_REQUEST['account_id'] ?? 0;
            $request_instance = new AccountHeadMap();
            $request_instance->update_properties($document_type_id,$account_id);
            return $request_instance->assign()->conclusion();
        }

        function import_items(){
            return (new ImportItem())->add()->conclusion();

        }

        function import_customers(){
            return (new ImportCustomer())->add()->conclusion();

        }


        function add_map_source($source_type,$check_exist=false){

            $result = array();
            $parent_id = $_REQUEST['parent_id'] ?? 0;
            if ($parent_id == 'start'){
                $request_instance = new PrimaryAccount();
                $result = $request_instance->add()->conclusion();
            }
            else{
                $request_instance = new SecondaryAccount();
                $result = $request_instance->add()->conclusion();
            }

            return $result;


        }

        function add_item_to_branch_multiple(){
            return (new ItemEnrollment())->multiple_enrollment()->conclusion();
        }

        function add_item(){
            $request_instance = new Item();
            return $request_instance->add()->conclusion();
        }

        function add_item_from_document($item_name){
            $request_instance = new Item();
            $_REQUEST['active'] = 1;
            $_REQUEST['item_name'] = $item_name;
            $_REQUEST['selling_price'] = 1;
            $_REQUEST['from_document'] = 1;
            $_REQUEST['item_unit'] = 'PCS';
            $_REQUEST['permission_branches'] = array('all');
            $result = $request_instance->add()->conclusion();
            if ($result['status']){
                $branch_item_instance = new BranchItem($request_instance->assistant->crud->connection);
                $branch_item_instance->update_properties($result['item_id'],$request_instance->assistant->client->logged_branch_id());
                if (!$branch_item_instance->branch_item_id){
                    $result['status'] = 0;
                }
                else{
                    $branch_items = $branch_item_instance->estimate_branch_items(array("branch_item_ids"=>array($branch_item_instance->branch_item_id)),1);
                    if ($branch_items->data){
                        $result['data'] = $branch_items->data[0];
                        $result['status'] = 1;
                    }
                    else{
                        $result['status'] = 0;
                    }
                }
            }
            return $result;
        }
        public function payment(){
            return (new Payment())->add()->conclusion();
        }



        function add_invoice_bill($just_calculation=false,$auto_payment_switch=true,$pos=false,$document_raw_info=array(),$stock_adjustment=true){
            $result = array();
            $document_type = $_REQUEST['document_type'] ?? '';
            $document_type_option = $_REQUEST['type_option'] ?? '';
            if ($document_type == "invoice" and $document_type_option == "sale"){
                $invoice_instance = new Sale();
                $result = $invoice_instance->add()->conclusion();
            }
            return $result;
        }

        function add_invoice_clone(){
            $request_instance = new SaleDraftClone();
            return $request_instance->add()->conclusion();
        }

        function add_invoice_draft(){
            $request_instance = new SaleDraft();
            return $request_instance->add()->conclusion();
        }


        function invoice_customization(){
            $request_instance = new SaleCustomization();
            return $request_instance->invoice_customization()->conclusion();

        }

        function add_undelivered_cancel(){
            $request_instance = new UndeliveredCancel();
            return $request_instance->add()->conclusion();
        }



        function draft_to_invoice(){
            $request_instance = new SaleDraftClone();
            return $request_instance->draft_to_sale()->conclusion();
        }

        function item_promotion_adjustment(){
            $request_instance = new PromotionRule();
            return $request_instance->promotion_assign()->conclusion();
        }



        function add_invoice_bill_return(){
            $request_instance = new SaleReturn();
            return $request_instance->add()->conclusion();
        }

        function add_invoice_bill_change(){
            $request_instance = new SaleChange();
            return $request_instance->add()->conclusion();
        }


        function document_check($document_id){
            $_REQUEST['document_id'] = $document_id;
            $request_instance =  new CheckDocument();
            return $request_instance->assign_status()->conclusion();
        }


        function add_item_unit(){
            $request_instance = new Unit();
            return $request_instance->add()->conclusion();
        }
        
        function add_branch($type="branch"){
            $request_instance = new Branch();
            return $request_instance->add($type)->conclusion();
        }


        function add_item_to_branch(){
            $request_instance = new BranchItem();
            return $request_instance->stock_increment()->conclusion();

        }


        function add_business_category(){
            $request_instance = new BusinessType();
            return $request_instance->add()->conclusion();

        }

        function accounts_type_add_from_chart_of_account($accounts_map){
            $request_instance = new AccountHead();
            return $request_instance->add()->conclusion();
        }

        function add_routed_history(){
            $request_instance = new Route();
            return $request_instance->add_routed_history();
        }


    }